import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { mdiPalette, mdiHomeOutline, mdiSofaOutline, mdiBedOutline, mdiSilverwareForkKnife, mdiDesk, mdiDoor, mdiPlus, mdiMagnify, mdiPlay, mdiPencilOutline, mdiCheck, mdiCheckCircleOutline, mdiLightbulbOutline, mdiWeatherNight, mdiWeatherSunset, mdiMovieOpenOutline, mdiPower, mdiClose, mdiCogOutline, mdiContentCopy, mdiDownload, mdiMenu, mdiLayersOutline, mdiAlertCircleOutline } from '@mdi/js';
import type { DeviceFilter, Hass, Light, Scene, Snapshot, Target } from './types';
import { styles } from './styles';
import { createSceneId } from './scene-id';
import { createSceneCopy } from './scene-copy';
import { LivePreview } from './live-preview';
import { filterSceneDevices, sceneDeviceFilter } from './device-filter';
import { createDemo, DEMO_KEY, loadDemo } from './demo';
import { compositionError, hexToHs, hsToHex, refreshDemo, targetsFor } from './matching';
const NS = 'smarty_scene_designer';
const ICONS: Record<string,string> = {'mdi:palette':mdiPalette,'mdi:sofa':mdiSofaOutline,'mdi:weather-night':mdiWeatherNight,'mdi:weather-sunset':mdiWeatherSunset,'mdi:lightbulb':mdiLightbulbOutline,'mdi:movie':mdiMovieOpenOutline,'mdi:home':mdiHomeOutline,'mdi:power':mdiPower};
const icon = (path: string) => html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${path}></path></svg>`;
const roomIcon = (name: string) => /bed/i.test(name)?mdiBedOutline:/kitchen/i.test(name)?mdiSilverwareForkKnife:/office|study/i.test(name)?mdiDesk:/hall|entrance/i.test(name)?mdiDoor:mdiSofaOutline;
const errorText = (e: unknown) => e instanceof Error ? e.message : typeof e === 'object' && e && 'message' in e ? String(e.message) : 'Something went wrong. Please try again.';

export class SmartySceneDesigner extends LitElement {
  static styles = styles;
  static properties = { hass: { attribute:false }, demo:{type:Boolean,reflect:true}, data:{state:true}, view:{state:true}, query:{state:true}, filter:{state:true}, draft:{state:true}, duplicateSource:{state:true}, error:{state:true}, dialogError:{state:true}, busy:{state:true}, loading:{state:true}, toast:{state:true}, deviceQuery:{state:true}, confirmDelete:{state:true}, liveEdit:{state:true} };
  hass?: Hass;
  demo = false;
  data: Snapshot = {revision:0,scenes:[],areas:[],lights:[],statuses:{},entity_ids:{}};
  view = 'all'; query = ''; filter = 'all';
  draft: Scene | null = null;
  duplicateSource: string | null = null;
  error = ''; dialogError = ''; busy = ''; loading = true; toast = '';
  deviceQuery = ''; confirmDelete = false;
  liveEdit = false;
  private preview = new LivePreview(targets => this.applyPreview(targets), error => {
    this.liveEdit=false; this.dialogError=`Live Edit stopped: ${errorText(error)}`;
  });
  private initialized = false;
  private unsubscribe?: () => void;
  private connectedEpoch = 0;
  private reloadTimer?: ReturnType<typeof setTimeout>;
  private toastTimer?: ReturnType<typeof setTimeout>;
  private editorRevision = 0;
  private refreshInFlight = false;
  private refreshAgain = false;

  connectedCallback() {
    super.connectedCallback();
    this.connectedEpoch++;
    this.toggleAttribute('ha-dark', !!this.hass?.themes?.darkMode);
    if (this.hasAttribute('demo')) { this.demo = true; this.data = loadDemo(); this.loading = false; }
    if (this.hass && !this.demo) void this.initialize();
  }
  disconnectedCallback() {
    super.disconnectedCallback(); this.stopPreview(); this.connectedEpoch++; this.unsubscribe?.(); this.unsubscribe=undefined; this.initialized=false;
    clearTimeout(this.reloadTimer); clearTimeout(this.toastTimer);
  }
  protected updated(changed: PropertyValues) {
    if(changed.has('hass') && this.hass) {
      this.toggleAttribute('ha-dark', !!this.hass.themes?.darkMode);
      if(!this.demo && !this.initialized) void this.initialize();
    }
    if(changed.has('data') && this.filter.startsWith('area:') && !this.data.areas.some(area=>area.id===this.filter.slice(5))) this.filter='all';
    if(changed.has('dialogError') && this.dialogError) {
      this.renderRoot.querySelector('dialog .error')?.scrollIntoView({block:'nearest'});
    }
    if(changed.has('draft')) {
      const dialog = this.renderRoot.querySelector('dialog');
      if(this.draft && dialog && !dialog.open) {
        try { dialog.showModal(); }
        catch(e) { this.draft=null; this.error=`Could not open the scene editor: ${errorText(e)}`; }
      }
      if(!this.draft && dialog?.open) dialog.close();
    }
  }
  private async initialize() {
    if(this.initialized || !this.hass) return;
    this.initialized = true;
    const epoch = this.connectedEpoch;
    try {
      const unsub = await this.hass.connection.subscribeEvents(() => this.scheduleRefresh(), `${NS}_updated`);
      if(epoch !== this.connectedEpoch) { unsub(); return; }
      this.unsubscribe = unsub;
      await this.refresh();
    } catch(e) { this.error=errorText(e); this.initialized=false; this.loading=false; }
  }
  private scheduleRefresh() { clearTimeout(this.reloadTimer); this.reloadTimer = setTimeout(()=>void this.refresh(),150); }
  private async refresh() {
    if(!this.hass || this.demo) return;
    if(this.refreshInFlight) { this.refreshAgain = true; return; }
    this.refreshInFlight = true;
    try { this.data=await this.hass.callWS<Snapshot>({type:`${NS}/get`}); this.error=''; }
    catch(e) { this.error=errorText(e); }
    finally { this.loading=false; this.refreshInFlight=false; if(this.refreshAgain) { this.refreshAgain=false; this.scheduleRefresh(); } }
  }
  private notify(message: string) { this.toast=message; clearTimeout(this.toastTimer); this.toastTimer=setTimeout(()=>this.toast='',4000); }
  private persistDemo() { this.data=refreshDemo(this.data); try { localStorage.setItem(DEMO_KEY,JSON.stringify(this.data)); } catch { this.error='Browser storage is full or disabled. Demo changes will not survive a reload.'; } }
  private navigate(view: string) { this.view=view; }
  private areaName(id?: string) { return this.data.areas.find(a=>a.id===id)?.name || 'Missing room'; }
  private sceneLabel(scene: Scene) { return `${scene.kind==='master'?'Master':this.areaName(scene.area_id)} · ${scene.name}`; }
  private openEditor(scene?: Scene, kind: 'room'|'master' = 'room', area?: string) {
    this.stopPreview();
    this.duplicateSource=null;
    this.editorRevision=this.data.revision; this.dialogError=''; this.deviceQuery=''; this.confirmDelete=false;
    try {
      this.draft=scene?structuredClone(scene):{id:createSceneId(),name:'',kind,icon:kind==='master'?'mdi:home':'mdi:sofa',area_id:kind==='room'?(area || (this.filter.startsWith('area:')?this.filter.slice(5):this.data.areas[0]?.id || '')):undefined,targets:kind==='room'?{}:undefined,children:kind==='master'?[]:undefined,transition:2,off_mode:'none'};
    } catch(e) { this.error=`Could not open the scene editor: ${errorText(e)}`; }
  }
  private openDuplicate(scene: Scene) {
    if(this.busy) return;
    try {
      this.openEditor(createSceneCopy(scene,createSceneId()));
      if(this.draft) this.duplicateSource=scene.name;
    } catch(e) { this.error=`Could not duplicate this scene: ${errorText(e)}`; }
  }
  private closeEditor() { if(!this.busy) { this.stopPreview(); this.draft=null; this.duplicateSource=null; this.dialogError=''; } }
  private edit(patch: Partial<Scene>) {
    if(this.busy) return;
    if(patch.area_id !== undefined && patch.area_id !== this.draft?.area_id) { this.stopPreview(); this.deviceQuery=''; patch={...patch,device_filter:{areas:[patch.area_id],selection:'all'}}; }
    this.draft={...this.draft!,...patch}; this.dialogError='';
    if(this.liveEdit && patch.targets) this.preview.update(this.draft.targets || {});
  }
  private stopPreview() { this.liveEdit=false; this.preview.stop(); }
  private toggleLiveEdit(enabled: boolean) {
    if(this.busy || this.draft?.kind !== 'room') return;
    this.dialogError=''; this.liveEdit=enabled;
    if(enabled) this.preview.start(this.draft.targets || {}); else this.preview.stop();
  }
  private async applyPreview(targets: Record<string, Target>) {
    targets=Object.fromEntries(Object.entries(targets).filter(([id])=>this.data.lights.some(l=>l.entity_id===id&&!['unavailable','unknown'].includes(l.state))));
    if(!Object.keys(targets).length) return;
    if(this.demo) {
      this.data={...this.data,lights:this.data.lights.map(light=>{
        const target=targets[light.entity_id]; if(!target) return light;
        const {state,...attributes}=target;
        return {...light,state,attributes:{...light.attributes,...attributes,...(target.color_temp_kelvin?{color_mode:'color_temp'}:target.hs_color?{color_mode:'hs'}:{})}};
      })}; this.persistDemo();
    } else {
      // Preview immediately; the scene's saved transition is used on activation.
      await this.hass!.callService('scene','apply',{entities:targets,transition:0});
    }
  }
  private updateTarget(id: string, patch: Partial<Target>) { const target={...this.draft!.targets![id],...patch}; if(target.state==='off') this.edit({targets:{...this.draft!.targets,[id]:{state:'off'}}}); else this.edit({targets:{...this.draft!.targets,[id]:target}}); }
  private capture(light: Light): Target {
    if(light.state==='off') return {state:'off'};
    const a=light.attributes, result: Target = {state:'on'};
    if(a.brightness !== undefined && a.brightness > 0) result.brightness=a.brightness;
    if(a.color_mode==='color_temp' && a.color_temp_kelvin) result.color_temp_kelvin=a.color_temp_kelvin;
    else if(a.hs_color) result.hs_color=[...a.hs_color];
    return result;
  }
  private toggleLight(light: Light, selected: boolean) {
    const targets={...this.draft!.targets};
    if(selected) targets[light.entity_id]=this.capture(light); else delete targets[light.entity_id];
    this.edit({targets});
  }
  private setColorMode(light: Light, mode: string) {
    const target={...this.draft!.targets![light.entity_id]}; delete target.hs_color; delete target.color_temp_kelvin;
    if(mode==='temperature') target.color_temp_kelvin=Math.max(light.attributes.min_color_temp_kelvin||2000,Math.min(light.attributes.max_color_temp_kelvin||6500,2700));
    if(mode==='color') target.hs_color=light.attributes.hs_color || [35,65];
    this.edit({targets:{...this.draft!.targets,[light.entity_id]:target}});
  }
  private validation(): string {
    const s=this.draft!;
    if(!s.name.trim()) return 'Give your scene a name.';
    if(s.name.length>80) return 'Scene names can contain up to 80 characters.';
    if(s.kind==='room' && !s.area_id) return 'Choose a room. Create rooms in Home Assistant under Settings → Areas first.';
    if(s.kind==='room' && s.children?.length && !this.demo && !this.data.supports_room_children) return 'Restart Home Assistant to finish updating Smarty Scenes before saving included scenes.';
    if(!Number.isFinite(s.transition)||s.transition<0||s.transition>60) return 'Transition must be between 0 and 60 seconds.';
    if(this.data.scenes.some(other=>other.id!==s.id&&other.kind===s.kind&&other.area_id===s.area_id&&other.name.toLowerCase()===s.name.trim().toLowerCase())) return s.kind==='master'?'A master scene with that name already exists.':'That scene name already exists in this room.';
    if(s.off_mode==='scene' && (!s.off_scene_id || s.off_scene_id===s.id)) return 'Choose a different scene for the switch off action.';
    return compositionError(s,this.data);
  }
  private async save() {
    if(this.busy || !this.draft) return;
    this.dialogError=this.validation(); if(this.dialogError) return;
    this.busy='save';
    try {
      const scene=structuredClone(this.draft!); scene.name=scene.name.trim();
      if(this.liveEdit && !await this.preview.flush()) return;
      if(this.demo) { this.data={...this.data,revision:this.data.revision+1,scenes:[...this.data.scenes.filter(s=>s.id!==scene.id),scene]}; this.persistDemo(); }
      else this.data=await this.hass!.callWS<Snapshot>({type:`${NS}/save`,scene,revision:this.editorRevision});
      this.stopPreview(); this.draft=null; this.notify(`“${scene.name}” saved`);
    } catch(e) { this.dialogError=errorText(e); } finally { this.busy=''; }
  }
  private async deleteScene() {
    const scene=this.draft!;
    const dependent=this.data.scenes.find(s=>s.children?.includes(scene.id)||s.off_scene_id===scene.id);
    if(dependent) {this.dialogError=`Remove the reference in “${dependent.name}” before deleting this scene.`;return;}
    this.stopPreview();
    this.busy='delete';
    try {
      if(this.demo) {this.data={...this.data,revision:this.data.revision+1,scenes:this.data.scenes.filter(s=>s.id!==scene.id)};this.persistDemo();}
      else this.data=await this.hass!.callWS<Snapshot>({type:`${NS}/delete`,scene_id:scene.id,revision:this.editorRevision});
      this.draft=null;this.notify(`“${scene.name}” deleted`);
    } catch(e){this.dialogError=errorText(e);} finally{this.busy='';}
  }
  private unavailableLights(scene: Scene) {
    return this.data.statuses[scene.id]?.unavailable_entities ?? Object.keys(targetsFor(scene,this.data)).filter(id=>{
      const light=this.data.lights.find(l=>l.entity_id===id);
      return !light || ['unavailable','unknown'].includes(light.state);
    });
  }
  private async activate(scene: Scene) {
    this.busy=scene.id; this.error='';
    try {
      if(this.demo) {
        const unavailable=this.unavailableLights(scene);
        const targets=Object.fromEntries(Object.entries(targetsFor(scene,this.data)).filter(([id])=>!unavailable.includes(id)));
        if(!Object.keys(targets).length) throw new Error('No lights are available for this scene. Try again when a light reconnects.');
        this.data={...this.data,lights:this.data.lights.map(light=>{
          const t=targets[light.entity_id]; if(!t) return light;
          const {state,...attrs}=t;
          return {...light,state,attributes:{...light.attributes,...attrs,...(t.color_temp_kelvin?{color_mode:'color_temp'}:t.hs_color?{color_mode:'hs'}:{})}};
        })};this.persistDemo();
      } else {
        const entityId=this.data.entity_ids[scene.id]?.scene;
        if(!entityId) throw new Error('Home Assistant is still creating this scene entity. Try again in a moment.');
        await this.hass!.callService('scene','turn_on',{entity_id:entityId});await this.refresh();
      }
      const skipped=this.unavailableLights(scene).length;
      this.notify(`${this.demo?'Demo: ':''}“${scene.name}” applied${skipped?` · ${skipped} ${skipped===1?'light':'lights'} unavailable`:''}`);
    } catch(e){this.error=errorText(e);} finally{this.busy='';}
  }
  private exportScenes() {
    const blob=new Blob([JSON.stringify({format:'smarty-scene-designer',version:1,scenes:this.data.scenes},null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='smarty-scenes.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);this.notify('Scene definitions exported');
  }
  private filteredScenes() {
    return this.data.scenes.filter(scene=>{
      const included=this.filter==='all' || (this.filter==='matching'?this.data.statuses[scene.id]?.state==='on':this.filter.startsWith('area:')?scene.kind==='room'&&scene.area_id===this.filter.slice(5):scene.kind===this.filter);
      return included && `${scene.name} ${scene.kind==='room'?this.areaName(scene.area_id):'master'}`.toLowerCase().includes(this.query.toLowerCase());
    });
  }

  render() {
    return html`
      <header class="toolbar">${!this.demo?html`<button class="icon-button" aria-label="Toggle Home Assistant sidebar" @click=${()=>this.dispatchEvent(new CustomEvent('hass-toggle-menu',{bubbles:true,composed:true}))}>${icon(mdiMenu)}</button>`:nothing}<div class="brand-icon">${icon(mdiPalette)}</div><div class="brand"><span>Smarty</span> Scenes</div><div class="toolbar-end">${this.demo?html`<span class="demo-label">Demo · no devices connected</span>`:nothing}<button class="icon-button" aria-label="Settings" aria-pressed=${this.view==='settings'} @click=${()=>this.navigate(this.view==='settings'?'all':'settings')}>${icon(mdiCogOutline)}</button></div></header>
      <div class="shell"><main>${this.error?html`<div class="error" role="alert">${icon(mdiAlertCircleOutline)}<span>${this.error}</span><button @click=${()=>void this.refresh()}>Retry</button></div>`:nothing}${this.loading?html`<div class="loading">Loading your rooms and scenes…</div>`:this.view==='settings'?this.renderSettings():this.renderScenes()}</main></div>
      ${this.renderEditor()}${this.toast?html`<div class="toast" role="status">${icon(mdiCheckCircleOutline)}${this.toast}</div>`:nothing}`;
  }
  private renderSceneFilter(compact: boolean) {
    const options=[['all','All','All'],['room','Room scenes','Room'],['master','Master scenes','Master'],['matching','Active','Active']];
    return html`<select class=${compact?'filter-mobile':'filter-desktop'} aria-label="Filter scenes" .value=${this.filter} @change=${(e:Event)=>this.filter=(e.target as HTMLSelectElement).value}>${options.map(([key,label,shortLabel])=>html`<option value=${key} ?selected=${this.filter===key}>${compact?shortLabel:label}</option>`)}${this.data.areas.length?html`<optgroup label="Rooms">${this.data.areas.map(area=>html`<option value=${`area:${area.id}`} ?selected=${this.filter===`area:${area.id}`}>${area.name}</option>`)}</optgroup>`:nothing}</select>`;
  }
  private renderScenes() {
    const list=this.filteredScenes();
    const filteredEmpty=!!this.query || this.filter==='matching';
    const matching=this.data.scenes.filter(s=>this.data.statuses[s.id]?.state==='on').length;
    const title=this.filter==='master'?'Master scenes':this.filter.startsWith('area:')?this.areaName(this.filter.slice(5)):'Your scenes';
    const subtitle=this.filter==='master'?'One scene. Every room, just the way you like it.':this.filter.startsWith('area:')?'Set the mood, one light at a time.':'The right atmosphere, in every room.';
    const groups: {title:string;path:string;scenes:Scene[];area?:string}[]=[];
    if(list.some(s=>s.kind==='master')) groups.push({title:'Master scenes',path:mdiLayersOutline,scenes:list.filter(s=>s.kind==='master')});
    for(const area of this.data.areas) {const scenes=list.filter(s=>s.area_id===area.id&&s.kind==='room');if(scenes.length)groups.push({title:area.name,path:roomIcon(area.name),scenes,area:area.id});}
    const orphan=list.filter(s=>s.kind==='room'&&!this.data.areas.some(a=>a.id===s.area_id)); if(orphan.length)groups.push({title:'Missing rooms',path:mdiAlertCircleOutline,scenes:orphan});
    return html`<div class="page-heading"><div><h1>${title}</h1><p>${subtitle}</p></div><div class="heading-actions">${this.filter!=='master'?html`<button class="outlined" @click=${()=>this.openEditor(undefined,'master')}>${icon(mdiLayersOutline)}New master</button>`:nothing}<button class="primary" @click=${()=>this.openEditor(undefined,this.filter==='master'?'master':'room')}>${icon(mdiPlus)}${this.filter==='master'?'New master':'New scene'}</button></div></div>
      <div class="stats"><div class="stat">${icon(mdiPalette)}<div><div class="stat-value">${this.data.scenes.length}</div><div class="stat-label">${this.data.scenes.length===1?'scene':'scenes'}</div></div></div><div class="stat">${icon(mdiHomeOutline)}<div><div class="stat-value">${this.data.areas.length}</div><div class="stat-label">${this.data.areas.length===1?'room':'rooms'}</div></div></div><div class="stat">${icon(mdiCheckCircleOutline)}<div><div class="stat-value">${matching}</div><div class="stat-label">active</div></div></div></div>
      <div class="filterbar"><div class="scene-filter ${this.filter!=='all'?'filtered':''}">${this.renderSceneFilter(false)}${this.renderSceneFilter(true)}</div><label class="search">${icon(mdiMagnify)}<input aria-label="Search scenes" placeholder="Search scenes" .value=${this.query} @input=${(e:Event)=>this.query=(e.target as HTMLInputElement).value}></label></div>
      ${groups.length?groups.map(group=>html`<section><div class="section-title">${group.area&&this.data.areas.find(area=>area.id===group.area)?.icon?html`<ha-icon class="area-icon" .icon=${this.data.areas.find(area=>area.id===group.area)!.icon} aria-hidden="true"></ha-icon>`:icon(group.path)}<h2>${group.title}</h2><span>${group.scenes.length} scenes</span><button class="text-button" @click=${()=>this.openEditor(undefined,group.area?'room':'master',group.area)}>${icon(mdiPlus)}Add scene</button></div><div class="cards">${repeat(group.scenes,s=>s.id,s=>this.renderCard(s))}</div></section>`):html`<div class="empty">${icon(mdiPalette)}<h2>${filteredEmpty?'No scenes match your filter':'Start with a little atmosphere'}</h2><p>${filteredEmpty?'Try another search or filter to find your scenes.':'Create a room scene with your favorite light settings, then bring rooms together in a master scene.'}</p><button class="primary" @click=${()=>filteredEmpty?(this.query='',this.filter='all'):this.openEditor(undefined,this.filter==='master'?'master':'room')}>${filteredEmpty?'Clear filters':'Create your first scene'}</button></div>`}
      `;
  }
  private renderCard(scene: Scene) {
    const status=this.data.statuses[scene.id] || {state:'unavailable',matched:0,total:0,unit:'lights'};
    const targets=Object.values(targetsFor(scene,this.data));
    const unavailable=this.unavailableLights(scene);
    const available=targets.length-unavailable.length;
    const colorClass=scene.icon==='mdi:weather-night'?'night':scene.icon==='mdi:sofa'?'relax':'';
    return html`<article class="scene-card ${status.state==='on'?'matching':''}"><div class="card-main"><div class="row spread"><div class="scene-symbol ${colorClass}">${icon(ICONS[scene.icon]||mdiPalette)}</div><span class="badge ${status.state}">${status.state==='on'?icon(mdiCheck):status.state==='unavailable'?icon(mdiAlertCircleOutline):nothing}${status.state==='on'?'Active':status.state==='unavailable'?'Unavailable':'Off'}</span></div><div class="card-heading"><h3>${scene.name}</h3></div><div class="card-meta">${scene.kind==='master'?`${scene.children?.length||0} rooms`:`${targets.length} ${targets.length===1?'light':'lights'}`} · ${scene.transition}s transition${scene.off_mode!=='none'?' · Switch enabled':''}</div>
      ${scene.kind==='master'?html`<div class="master-rooms">${(scene.children||[]).map(id=>{const child=this.data.scenes.find(s=>s.id===id);return html`<div class="master-room">${icon(this.data.statuses[id]?.state==='on'?mdiCheckCircleOutline:roomIcon(this.areaName(child?.area_id)))}<span>${this.areaName(child?.area_id)}</span><span class="room-state">${child?.name||'Missing scene'}</span></div>`;})}</div><div class="progress"><span style=${`width:${status.total?status.matched/status.total*100:0}%`}></span></div>`:html`<div class="swatches">${targets.slice(0,7).map(target=>html`<span class="swatch ${target.state==='off'?'off':''}" title=${target.state==='off'?'Off':target.color_temp_kelvin?`${target.color_temp_kelvin} K`:'On'} style=${`--color:${target.hs_color?hsToHex(target.hs_color):target.color_temp_kelvin&&target.color_temp_kelvin>4500?'#c9dfff':'#efbd73'}`}></span>`)}<span>${targets.every(t=>t.state==='off')?'All lights off':`${targets.filter(t=>t.state==='on').length} ${targets.filter(t=>t.state==='on').length===1?'light':'lights'} on`}</span></div>`}
      ${scene.kind==='room' && scene.children?.length ? html`<div class="included-note">${icon(mdiLayersOutline)}<span>Includes ${scene.children.length===1?this.includedLabel(scene.children[0]):`${scene.children.length} scenes`}</span></div>`:nothing}
      ${unavailable.length?html`<div class="availability-note">${icon(mdiAlertCircleOutline)}<span>${available?`${unavailable.length} ${unavailable.length===1?'light':'lights'} unavailable`:'No lights available'}<small>${unavailable.map(id=>this.data.lights.find(light=>light.entity_id===id)?.name||id).join(', ')}</small></span></div>`:nothing}</div><div class="card-footer"><button class="text-button" aria-label=${`Activate ${this.sceneLabel(scene)}`} ?disabled=${!!this.busy||available===0} @click=${()=>void this.activate(scene)}>${icon(mdiPlay)}${this.busy===scene.id?'Applying…':'Activate'}</button><div class="card-actions"><button class="icon-button" aria-label=${`Duplicate ${this.sceneLabel(scene)}`} title="Duplicate scene" ?disabled=${!!this.busy} @click=${()=>this.openDuplicate(scene)}>${icon(mdiContentCopy)}</button><button class="icon-button" aria-label=${`Edit ${this.sceneLabel(scene)}`} title="Edit scene" @click=${()=>this.openEditor(scene)}>${icon(mdiPencilOutline)}</button></div></div></article>`;
  }
  private renderSettings() {
    return html`<button class="text-button back-to-scenes" @click=${()=>this.navigate('all')}>Back to scenes</button><div class="page-heading"><div><h1>Settings & help</h1><p>A little control over how Smarty Scenes feels and works.</p></div></div><div class="settings"><section class="settings-section"><h2>Scene status</h2><p>A scene is Active when at least one light is available and all available lights use the saved settings. Otherwise it is Off. These small tolerances account for device rounding.</p>${[['Brightness','Only checked when explicitly saved.','±3%'],['White temperature','Compared in Kelvin, in white temperature mode.','±150 K'],['Color','Hue wraps correctly around the color wheel.','±5° hue / ±5% saturation'],['Unavailable devices','Offline lights are skipped. Available lights still work. Missing settings on an available light keep the scene Off.','Shown separately'],['Lights that are off','Brightness and color are ignored.','On/off only']].map(([title,desc,value])=>html`<div class="settings-row"><div><strong>${title}</strong><p>${desc}</p></div><span>${value}</span></div>`)}</section><section class="settings-section"><h2>Scenes & switches</h2><p>Every saved scene creates a native Home Assistant scene and a status binary sensor. Choose an off action in the editor to create a switch as well. Room scenes can include other room scenes. Activating one applies all the included lights together, using the transition of the scene you activate.</p><p>Saving edits does not change any lights unless Live Edit is enabled. Live Edit previews only the lights you select directly. They keep their last preview when you stop. Use Activate to apply a saved scene. Scene definitions are stored in Home Assistant and included in your Home Assistant backups.</p><button class="outlined" @click=${this.exportScenes}>${icon(mdiDownload)}Export scene definitions</button><p class="small" style="margin-top:12px">Export is a portable JSON reference. Restore your integration data using a Home Assistant backup.</p></section>${this.demo?html`<section class="settings-section"><h2>Try the live status</h2><p>This preview uses sample rooms and stores changes only in this browser. Change a simulated light to see Active/Off indicators update.</p><button class="outlined" @click=${()=>{const first=this.data.lights[0];this.data={...this.data,lights:this.data.lights.map((l,i)=>i===0?{...l,state:l.state==='on'?'off':'on'}:l)};this.persistDemo();this.notify(`${first.name} changed in demo`);}}>Toggle living room floor lamp</button><button class="text-button" @click=${()=>{this.data=createDemo();this.persistDemo();this.notify('Demo reset');}}>Reset demo</button></section>`:nothing}<p class="muted small">Smarty Scenes · v0.1.17 · <a href="https://github.com/mikaeltyrsen/smarty-scene-designer" target="_blank" rel="noopener noreferrer">Source & installation</a></p></div>`;
  }
  private renderDuplicateDialog() {
    return html`<dialog class="duplicate-dialog" aria-labelledby="duplicate-title" @cancel=${(e:Event)=>{e.preventDefault();this.closeEditor();}}><form class="dialog-layout" @submit=${(e:Event)=>{e.preventDefault();void this.save();}}><header class="dialog-header"><div class="scene-symbol">${icon(mdiContentCopy)}</div><div><h2 id="duplicate-title">Duplicate scene</h2><p>Create a copy of “${this.duplicateSource}”.</p></div><button type="button" class="icon-button" aria-label="Close duplicate dialog" ?disabled=${!!this.busy} @click=${this.closeEditor}>${icon(mdiClose)}</button></header><div class="dialog-content">${this.dialogError?html`<div class="error" role="alert">${icon(mdiAlertCircleOutline)}${this.dialogError}</div>`:nothing}<label class="field"><span>New scene name</span><input autofocus required maxlength="80" aria-label="New scene name" aria-describedby="duplicate-help" .value=${this.draft!.name} ?disabled=${!!this.busy} @input=${(e:Event)=>this.edit({name:(e.target as HTMLInputElement).value})}><small id="duplicate-help">The copy keeps the same settings and room filters. Your lights stay as they are.</small></label></div><footer class="dialog-footer"><button type="button" ?disabled=${!!this.busy} @click=${this.closeEditor}>Cancel</button><button type="submit" class="primary" ?disabled=${!!this.busy}>${this.busy==='save'?'Creating…':'Create scene'}</button></footer></form></dialog>`;
  }
  private renderEditor() {
    if(this.draft && this.duplicateSource!==null) return this.renderDuplicateDialog();
    const s=this.draft;const existing=!!s&&this.data.scenes.some(scene=>scene.id===s.id);
    return html`<dialog aria-labelledby="editor-title" @cancel=${(e:Event)=>{e.preventDefault();this.closeEditor();}}>${s?html`<div class="dialog-layout"><header class="dialog-header"><div class="scene-symbol">${icon(ICONS[s.icon]||mdiPalette)}</div><div><h2 id="editor-title">${existing?'Edit': 'New'} ${s.kind==='master'?'master':'room'} scene</h2><p>${s.kind==='master'?'Bring your favorite room scenes together.':'Choose lights and room scenes to run together.'}</p></div><button class="icon-button" aria-label="Close scene editor" ?disabled=${!!this.busy} @click=${this.closeEditor}>${icon(mdiClose)}</button></header><div class="dialog-content">${this.dialogError?html`<div class="error" role="alert">${icon(mdiAlertCircleOutline)}${this.dialogError}</div>`:nothing}<fieldset class="editor-fields" ?disabled=${!!this.busy}><div class="form-grid"><label class="field"><span>Scene name</span><input autofocus maxlength="80" placeholder=${s.kind==='master'?'e.g. Evening at home':'e.g. Cozy'} .value=${s.name} @input=${(e:Event)=>this.edit({name:(e.target as HTMLInputElement).value})}></label>${s.kind==='room'?html`<label class="field"><span>Room</span><select .value=${s.area_id||''} @change=${(e:Event)=>this.edit({area_id:(e.target as HTMLSelectElement).value,targets:{}})}><option value="" disabled>Choose a room</option>${this.data.areas.map(a=>html`<option value=${a.id} ?selected=${s.area_id===a.id}>${a.name}</option>`)}</select></label>`:html`<label class="field"><span>Transition</span><input type="number" min="0" max="60" step="0.5" .value=${String(s.transition)} @input=${(e:Event)=>this.edit({transition:(e.target as HTMLInputElement).valueAsNumber})}><small>Seconds, applied to every selected room.</small></label>`}<div class="field"><span>Icon</span><div class="icon-picker">${Object.entries(ICONS).map(([key,path])=>html`<button class=${s.icon===key?'selected':''} aria-label=${`Icon ${key.slice(4)}`} aria-pressed=${s.icon===key} @click=${()=>this.edit({icon:key})}>${icon(path)}</button>`)}</div></div>${s.kind==='room'?html`<label class="field"><span>Transition</span><input type="number" min="0" max="60" step="0.5" .value=${String(s.transition)} @input=${(e:Event)=>this.edit({transition:(e.target as HTMLInputElement).valueAsNumber})}><small>Seconds. Supported lights fade to their new settings.</small></label>`:nothing}</div>${s.kind==='room'?this.renderRoomEditor(s):this.renderMasterEditor(s)}<section class="form-section"><h3>Home Assistant switch</h3><p>Choose what switching this scene off should do. Its on/off status always follows the lights.</p><label class="field" style="margin-top:14px"><span>When switched off</span><select .value=${s.off_mode} @change=${(e:Event)=>this.edit({off_mode:(e.target as HTMLSelectElement).value as Scene['off_mode'],off_scene_id:undefined})}><option value="none" ?selected=${s.off_mode==='none'}>No switch — scene and status sensor only</option><option value="lights_off" ?selected=${s.off_mode==='lights_off'}>Turn off the lights included in this scene</option><option value="scene" ?selected=${s.off_mode==='scene'}>Activate another scene</option></select></label>${s.off_mode==='scene'?html`<label class="field" style="margin-top:12px"><span>Off scene</span><select .value=${s.off_scene_id||''} @change=${(e:Event)=>this.edit({off_scene_id:(e.target as HTMLSelectElement).value})}><option value="">Select a scene</option>${this.data.scenes.filter(other=>other.id!==s.id).map(other=>html`<option value=${other.id} ?selected=${s.off_scene_id===other.id}>${this.sceneLabel(other)}</option>`)}</select></label>`:nothing}${existing&&this.data.entity_ids[s.id]?html`<div class="entity-list">${Object.values(this.data.entity_ids[s.id]).map(id=>html`<code>${id}</code>`)}</div>`:html`<div class="inline-note">${this.demo?'Demo preview: no Home Assistant entities are created.':'A native scene and status sensor will be created when you save.'}</div>`}</section></fieldset>${this.confirmDelete?html`<div class="error" role="alert" style="margin:20px 0 0;display:block">Delete “${s.name}” and its generated entities? Existing automations using them will need updating.<div class="row" style="margin-top:10px"><button class="danger outlined" ?disabled=${!!this.busy} @click=${()=>void this.deleteScene()}>Delete permanently</button><button @click=${()=>this.confirmDelete=false}>Keep scene</button></div></div>`:nothing}</div><footer class="dialog-footer">${existing?html`<button class="danger" ?disabled=${!!this.busy} @click=${()=>this.confirmDelete=true}>Delete</button>`:nothing}<button ?disabled=${!!this.busy} @click=${this.closeEditor}>Cancel</button><button class="primary" ?disabled=${!!this.busy} @click=${()=>void this.save()}>${this.busy==='save'?'Saving…':'Save scene'}</button></footer></div>`:nothing}</dialog>`;
  }
  private renderMasterEditor(scene: Scene) {
    return html`<section class="form-section"><h3>Room scenes</h3><p>Choose one scene per room. Each selection also runs its included scenes.</p>${this.data.areas.map(area=>{
      const options=this.data.scenes.filter(s=>s.kind==='room'&&s.area_id===area.id);
      const selected=(scene.children||[]).find(id=>options.some(s=>s.id===id)) || '';
      return html`<label class="room-select"><span>${icon(roomIcon(area.name))}${area.name}</span><select aria-label=${`Scene for ${area.name}`} .value=${selected} @change=${(e:Event)=>{const value=(e.target as HTMLSelectElement).value;this.edit({children:[...(scene.children||[]).filter(id=>!options.some(s=>s.id===id)),...(value?[value]:[])]});}}><option value="">${options.length?'Leave unchanged':'Create a room scene first'}</option>${options.map(s=>html`<option value=${s.id} ?selected=${selected===s.id}>${s.name}</option>`)}</select></label>`;
    })}<div class="inline-note">Master scenes use the latest saved version of each room scene. Editing a room scene automatically updates every master that uses it.</div></section>`;
  }
  private includedLabel(id: string) {
    const child=this.data.scenes.find(s=>s.id===id);
    if(!child) return 'Missing scene';
    const area=this.areaName(child.area_id);
    return child.name.startsWith(area+' ') ? child.name : `${area} · ${child.name}`;
  }
  private renderIncludedScenes(scene: Scene) {
    if(!this.demo && !this.data.supports_room_children) {
      return html`<div class="inline-note">Restart Home Assistant to finish updating Smarty Scenes and include other room scenes.</div>`;
    }
    const ids=scene.children || [];
    const groups=this.data.areas.map(area=>({
      area,
      options:this.data.scenes.filter(s=>s.kind==='room' && s.area_id===area.id && s.id!==scene.id && !ids.includes(s.id))
        .sort((a,b)=>a.name.localeCompare(b.name))
    })).filter(group=>group.options.length).sort((a,b)=>a.area.name.localeCompare(b.area.name));
    const add=(event: Event)=>{
      const picker=event.currentTarget as HTMLSelectElement;
      const value=picker.value;
      picker.value='';
      if(value) this.edit({children:[...ids,value]});
    };
    const issue=ids.length ? compositionError(scene,this.data) : '';
    return html`<section class="form-section included-scenes" aria-labelledby="included-title">
      <h3 id="included-title">Included scenes</h3>
      <p id="included-help">Run other room scenes with these lights. Each uses its latest saved settings and this scene’s transition.</p>
      <div aria-live="polite">
        ${repeat(ids,id=>id,id=>html`<div class="included-row">
          ${icon(mdiLayersOutline)}<span class="grow">${this.includedLabel(id)}</span>
          <button type="button" class="icon-button" aria-label=${`Remove ${this.includedLabel(id)}`}
            @click=${()=>this.edit({children:ids.filter(other=>other!==id)})}>${icon(mdiClose)}</button>
        </div>`)}
      </div>
      ${groups.length?html`<select aria-label="Add a scene" aria-describedby="included-help" @change=${add}>
        <option value="" disabled selected>Add a scene…</option>
        ${groups.map(({area,options})=>html`<optgroup label=${area.name}>
          ${options.map(s=>html`<option value=${s.id}>${s.name}</option>`)}
        </optgroup>`)}
      </select>`:html`<p>${ids.length?'All other room scenes are included.':'Save another room scene to include it here.'}</p>`}
      ${issue && !this.dialogError?html`<div class="error" role="alert">${icon(mdiAlertCircleOutline)}${issue}</div>`:nothing}
    </section>`;
  }
  private renderDeviceFilters(scene: Scene, filters: DeviceFilter) {
    const rooms=[...this.data.areas,{id:'',name:'No room'}];
    for(const id of filters.areas || []) if(!rooms.some(room=>room.id===id)) rooms.push({id,name:`Missing room (${id})`});
    const label=filters.areas===null?'All rooms':filters.areas.length===1?rooms.find(room=>room.id===filters.areas![0])!.name:`${filters.areas.length} rooms`;
    return html`<details class="device-room-filter" @toggle=${(e:Event)=>{const menu=e.currentTarget as HTMLDetailsElement;if(menu.open)menu.querySelector('.device-filter-menu')?.scrollIntoView({block:'nearest'});}}><summary aria-label="Filter devices">${icon(mdiHomeOutline)}<span>${label}</span><span aria-hidden="true">▾</span></summary><div class="device-filter-menu"><label class="field"><span>Show devices</span><select aria-label="Device selection filter" .value=${filters.selection} @change=${(e:Event)=>this.edit({device_filter:{...filters,selection:(e.target as HTMLSelectElement).value as DeviceFilter['selection']}})}>${[['all','All devices'],['selected','Selected'],['unselected','Unselected'],['unavailable','Unavailable']].map(([value,label])=>html`<option value=${value} ?selected=${filters.selection===value}>${label}</option>`)}</select></label><strong>Rooms</strong><label class="device-room-option"><input type="checkbox" aria-label="Show devices from all rooms" .checked=${filters.areas===null} @change=${(e:Event)=>this.edit({device_filter:{...filters,areas:(e.target as HTMLInputElement).checked?null:[]}})}>All rooms</label><div class="device-room-options">${rooms.map(room=>html`<label class="device-room-option"><input type="checkbox" aria-label=${`Show devices from ${room.name}`} .checked=${filters.areas===null||filters.areas.includes(room.id)} @change=${(e:Event)=>{const chosen=filters.areas===null?rooms.map(room=>room.id):filters.areas;this.edit({device_filter:{...filters,areas:(e.target as HTMLInputElement).checked?[...new Set([...chosen,room.id])]:chosen.filter(id=>id!==room.id)}});}}>${room.name}</label>`)}</div><button class="text-button" @click=${(e:Event)=>{(e.currentTarget as HTMLElement).closest('details')!.open=false;}}>Done</button></div></details>`;
  }
  private renderRoomEditor(scene: Scene) {
    const filters=sceneDeviceFilter(scene);
    const devices=filterSceneDevices(this.data,scene,filters,this.deviceQuery);
    const inherited=new Map<string,string>();
    for(const id of scene.children || []) {
      const child=this.data.scenes.find(s=>s.id===id);
      if(child) for(const light of Object.keys(targetsFor(child,this.data))) inherited.set(light,id);
    }
    return html`${this.renderIncludedScenes(scene)}
      <section class="form-section"><div class="live-edit ${this.liveEdit?'enabled':''}"><label><input type="checkbox" .checked=${this.liveEdit} @change=${(e:Event)=>this.toggleLiveEdit((e.target as HTMLInputElement).checked)}>Live Edit</label><p>${this.demo?'Preview changes on simulated lights.':'Apply changes to selected lights as you edit.'} ${scene.children?.length?'Included scenes run only on activation. ':''}Lights keep their last preview when you turn this off or close the editor.</p></div><div class="row spread"><div><h3>Lights</h3><p class="muted small" style="margin-top:6px">${Object.keys(scene.targets||{}).length} selected${inherited.size?` directly · ${inherited.size} via included scenes`:' · Unselected lights stay unchanged.'}</p></div><button class="text-button small" @click=${()=>{const targets={...scene.targets};for(const id of Object.keys(targets)){const light=this.data.lights.find(l=>l.entity_id===id);if(light&&!['unavailable','unknown'].includes(light.state))targets[id]=this.capture(light);}this.edit({targets});}}>Use current states</button></div><div class="device-filters">${this.renderDeviceFilters(scene,filters)}<label class="search">${icon(mdiMagnify)}<input type="search" aria-label="Search devices" placeholder="Search devices" .value=${this.deviceQuery} @input=${(e:Event)=>this.deviceQuery=(e.target as HTMLInputElement).value}></label></div><div class="device-filter-summary"><span role="status">${devices.length} shown · ${Object.keys(scene.targets||{}).length} selected</span><span>Filters saved with scene</span></div><div class="light-list">${repeat(devices,row=>row.light.entity_id,({light,missing})=>missing?html`<div class="light-row"><span class="grow">${light.entity_id}<small>Missing light — remove or restore this device.</small></span><button aria-label=${`Remove ${light.entity_id}`} @click=${()=>{const targets={...scene.targets};delete targets[light.entity_id];this.edit({targets});}}>Remove</button></div>`:this.renderLight(light,scene.targets?.[light.entity_id],inherited.get(light.entity_id)))}</div>${!devices.length?html`<div class="inline-note">No devices found. Try another search or filter. Selected lights stay in this scene.<button class="text-button small" @click=${()=>{this.deviceQuery='';this.edit({device_filter:{areas:null,selection:'all'}});}}>Show all devices</button></div>`:nothing}</section>`;
  }
  private renderLight(light: Light, target?: Target, inheritedFrom?: string) {
    if(inheritedFrom && !target) return html`<div class="light-editor"><div class="light-row">
      ${icon(mdiLayersOutline)}<span class="grow">${light.name}<small>Included via ${this.includedLabel(inheritedFrom)}</small></span>
    </div></div>`;
    const modes=light.attributes.supported_color_modes || [];
    const supportsBrightness=modes.some(m=>!['onoff','unknown'].includes(m));
    const supportsColor=modes.some(m=>['hs','xy','rgb','rgbw','rgbww'].includes(m));
    const colorMode=target?.color_temp_kelvin?'temperature':target?.hs_color?'color':'unchanged';
    const unavailable=['unavailable','unknown'].includes(light.state);
    return html`<div class="light-editor ${target?'selected':''}"><div class="light-row"><label><input type="checkbox" aria-label=${`Include ${light.name}`} .checked=${!!target} ?disabled=${unavailable&&!target} @change=${(e:Event)=>this.toggleLight(light,(e.target as HTMLInputElement).checked)}>${icon(mdiLightbulbOutline)}<span>${light.name}<small>${unavailable?'Unavailable':light.entity_id}</small></span></label>${target?html`<div class="power-choice"><button class=${target.state==='on'?'selected':''} aria-label=${`Set ${light.name} on`} aria-pressed=${target.state==='on'} @click=${()=>this.updateTarget(light.entity_id,{state:'on'})}>On</button><button class=${target.state==='off'?'selected':''} aria-label=${`Set ${light.name} off`} aria-pressed=${target.state==='off'} @click=${()=>this.updateTarget(light.entity_id,{state:'off'})}>Off</button></div>`:nothing}</div>${target?.state==='on'?html`<div class="light-controls">${supportsBrightness?html`<div><label class="row" style="display:flex"><input type="checkbox" aria-label=${`Set brightness for ${light.name}`} .checked=${target.brightness!==undefined} @change=${(e:Event)=>{const t={...target};if((e.target as HTMLInputElement).checked)t.brightness=light.attributes.brightness||128;else delete t.brightness;this.edit({targets:{...this.draft!.targets,[light.entity_id]:t}});}}>Brightness <span class="value">${target.brightness!==undefined?`${Math.round(target.brightness/255*100)}%`:'Unchanged'}</span></label>${target.brightness!==undefined?html`<input type="range" aria-label=${`${light.name} brightness`} min="1" max="255" .value=${String(target.brightness)} @input=${(e:Event)=>this.updateTarget(light.entity_id,{brightness:Number((e.target as HTMLInputElement).value)})}>`:nothing}</div>`:html`<p class="muted small">This light supports on/off only.</p>`}${modes.includes('color_temp')||supportsColor?html`<div><select class="color-mode" aria-label=${`${light.name} color mode`} .value=${colorMode} @change=${(e:Event)=>this.setColorMode(light,(e.target as HTMLSelectElement).value)}><option value="unchanged" ?selected=${colorMode==='unchanged'}>Keep current color</option>${modes.includes('color_temp')?html`<option value="temperature" ?selected=${colorMode==='temperature'}>White temperature</option>`:nothing}${supportsColor?html`<option value="color" ?selected=${colorMode==='color'}>Color</option>`:nothing}</select>${colorMode==='temperature'?html`<label>Warm to cool <span class="value">${target.color_temp_kelvin} K</span></label><input type="range" aria-label=${`${light.name} temperature`} min=${light.attributes.min_color_temp_kelvin||2000} max=${light.attributes.max_color_temp_kelvin||6500} step="50" .value=${String(target.color_temp_kelvin)} @input=${(e:Event)=>this.updateTarget(light.entity_id,{color_temp_kelvin:Number((e.target as HTMLInputElement).value)})}>`:colorMode==='color'?html`<input type="color" aria-label=${`${light.name} color`} .value=${hsToHex(target.hs_color!)} @input=${(e:Event)=>this.updateTarget(light.entity_id,{hs_color:hexToHs((e.target as HTMLInputElement).value)})}>`:nothing}</div>`:nothing}</div>`:nothing}</div>`;
  }
}
if(!customElements.get('smarty-scene-designer')) customElements.define('smarty-scene-designer', SmartySceneDesigner);
