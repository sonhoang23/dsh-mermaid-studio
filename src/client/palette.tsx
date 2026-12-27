import type { NodeShape } from '../core/ir-types'
import { EDITABLE_SHAPES } from '../core/safe-flowchart'
import { translate } from './studio-preferences'
import type { Locale } from './studio-preferences'

export const SHAPE_NAMES={rect:'Process',round:'Rounded',stadium:'Start / End',rhombus:'Decision',subroutine:'Subroutine',cylinder:'Database',circle:'Circle',hexagon:'Preparation',asymmetric:'Asymmetric',parallelogram:'Input / Output',parallelogram_alt:'Input / Output (alt)',trapezoid:'Trapezoid',trapezoid_alt:'Trapezoid (alt)'} as const satisfies Record<NodeShape,string>
export const SHAPE_MIME='application/x-dsh-mermaid-shape'
export function isPaletteShape(value:string):value is NodeShape{
  return EDITABLE_SHAPES.some(shape=>shape===value)
}
export function shapeLabel(shape:NodeShape):string{return SHAPE_NAMES[shape].replace(/[()]/g,'')}
export function shapeDisplayName(locale:Locale,shape:NodeShape):string{return translate(locale,SHAPE_NAMES[shape])}
export function ShapeIcon({shape}:{shape:NodeShape}){
  const shapes:Partial<Record<NodeShape,string>>={
    rhombus:'M26 2 50 14 26 26 2 14Z',
    hexagon:'M10 3H42L50 14 42 25H10L2 14Z',
    asymmetric:'M3 3H40L50 14 40 25H3Z',
    parallelogram:'M10 3H50L42 25H2Z',
    parallelogram_alt:'M2 3H42L50 25H10Z',
    trapezoid:'M10 3H42L50 25H2Z',
    trapezoid_alt:'M2 3H50L42 25H10Z',
  }
  return <svg viewBox="0 0 52 28" width="36" height="23" aria-hidden="true" fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeWidth="1.5">
    {shapes[shape]?<path d={shapes[shape]}/>:shape==='circle'?<circle cx="26" cy="14" r="11"/>:
      shape==='cylinder'?<><path d="M4 6Q26 -2 48 6V22Q26 30 4 22Z"/><path d="M4 6Q26 14 48 6" fill="none"/></>:
      <><rect x="3" y="3" width="46" height="22" rx={shape==='stadium'?11:shape==='round'?5:1}/>{shape==='subroutine'&&<path d="M10 3V25M42 3V25" fill="none"/>}</>}
  </svg>
}
export function Palette({busy,locale='en',onAdd,onClose}:{busy:boolean;locale?:Locale;onAdd:(shape:NodeShape)=>void;onClose?:()=>void}){
  const t=(key:Parameters<typeof translate>[1])=>translate(locale,key)
  return <aside className="mg-palette" aria-label={t('Shape palette')}>
    <div className="mg-panel-heading"><strong>{t('Elements')}</strong><small>{t('Flowchart')}</small>{onClose&&<button type="button" onClick={onClose}>{t('Close elements')}</button>}</div>
    <div className="mg-palette-grid">{EDITABLE_SHAPES.map(shape=>{const name=shapeDisplayName(locale,shape);return <button key={shape} type="button" className="mg-palette-item"
      title={name} aria-label={t('Add ')+name} disabled={busy}
      draggable={!busy} onClick={()=>onAdd(shape)} onDragStart={e=>{
        if(busy){e.preventDefault();return}
        e.dataTransfer.setData(SHAPE_MIME,shape);e.dataTransfer.effectAllowed='copy'
      }}><ShapeIcon shape={shape}/><span>{name}</span></button>})}</div>
    <small className="mg-muted mg-palette-hint">{t('Click or drag a shape to add it.')}</small>
  </aside>
}
