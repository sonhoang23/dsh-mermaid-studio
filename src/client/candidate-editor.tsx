import {useEffect,useRef,useState} from 'react'
import {formatCandidate,reviewCandidate} from '../core/diagram-candidate'
import type {DraftScope,ReviewedCandidate} from '../core/diagram-candidate'
import {render} from './renderer'
import {convertDiagram} from '../core/diagram-conversion'
import type {ConversionProposal} from '../core/diagram-conversion'
import {detectDiagram} from '../core/diagram-registry'
import {translate} from './studio-preferences'
import type {Locale} from './studio-preferences'
function CandidatePreview({svg,alt}:{svg:string;alt:string}){
  const [url,setUrl]=useState('')
  useEffect(()=>{const next=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));setUrl(next)},[svg])
  useEffect(()=>()=>{if(url)URL.revokeObjectURL(url)},[url])
  return url?<img className="mg-candidate-preview" src={url} alt={alt}/>:null
}
export function CandidateEditor({base,current,busy,onClose,onApply,locale='en'}:{base:DraftScope;current:DraftScope;busy:boolean;onClose:()=>void;onApply:(candidate:ReviewedCandidate)=>boolean;locale?:Locale}){
  const t=(key:Parameters<typeof translate>[1])=>translate(locale,key)
  const [draft,setDraft]=useState(base.source),[review,setReview]=useState<ReviewedCandidate>(),[error,setError]=useState(''),[pending,setPending]=useState(false)
  const [conversion,setConversion]=useState<ConversionProposal>()
  const kind=detectDiagram(base.source)?.kind,target=kind==='mindmap'?'flowchart':kind==='flowchart'?'mindmap':undefined
  const request=useRef(0),controller=useRef<AbortController>(),draftInput=useRef<HTMLTextAreaElement>(null)
  useEffect(()=>{draftInput.current?.focus({preventScroll:true})},[])
  useEffect(()=>()=>{request.current++;controller.current?.abort()},[])
  const stale=base.documentId!==current.documentId||base.revision!==current.revision||base.source!==current.source
  function change(next:string){controller.current?.abort();request.current++;setPending(false);setReview(undefined);setError('');setConversion(undefined);setDraft(next)}
  async function check(){
    controller.current?.abort();const active=new AbortController();controller.current=active
    const id=++request.current;setReview(undefined);setError('');setPending(true)
    try{const candidate=await reviewCandidate(base,draft,source=>render(source,active.signal));if(request.current===id)setReview(candidate)}
    catch(err){if(request.current===id)setError(String(err instanceof Error?err.message:err))}
    finally{if(request.current===id)setPending(false)}
  }
  return <section className="mg-candidate" aria-label={t('Review proposed change')}>
    <div className="mg-panel-heading"><strong>{t('Review proposed change')}</strong><button type="button" onClick={onClose}>{t('Cancel review')}</button></div>
    <p>{locale==='vi'?'Dán mã nguồn Mermaid đề xuất hoặc định dạng bản gốc. Không có gì thay đổi cho đến khi nhấn Áp dụng; việc lưu workspace vẫn tách biệt.':'Paste a proposed Mermaid source or format the original. Nothing changes until Apply; workspace Save remains separate.'}</p>
    {stale&&<p role="alert">{t('Draft changed since review. Cancel and open a new review.')}</p>}
    <label className="mg-candidate-label">{t('Proposed Mermaid source')}<textarea ref={draftInput} value={draft} maxLength={100000} onChange={e=>change(e.target.value)} rows={5}/></label>
    <div className="mg-actions">
      <button type="button" disabled={stale||busy||pending} onClick={()=>{try{change(formatCandidate(base.source))}catch(err){setError(String(err instanceof Error?err.message:err))}}}>{t('Format original')}</button>
      {target&&<button type="button" disabled={stale||busy||pending} onClick={()=>{try{const proposal=convertDiagram(base.source,target);change(proposal.source);setConversion(proposal)}catch(err){setError(String(err instanceof Error?err.message:err))}}}>{locale==='vi'?'Chuyển sang ':'Convert to '}{target}</button>}
      <button type="button" disabled={stale||busy||pending||draft===base.source} onClick={()=>void check()}>{t(pending?'Reviewing…':'Validate proposal')}</button>
    </div>
    {error&&<p role="alert">{error}</p>}
    {conversion&&<div role="status"><strong>{t('Conversion loss report')}</strong><ul>{conversion.losses.map(loss=><li key={loss}>{loss}</li>)}{conversion.idChanges.map(change=><li key={change.from}>{change.from} → {change.to}</li>)}</ul></div>}
    {review&&<div className="mg-candidate-result">
      <p role="status">{t('Proposal validated and rendered locally.')}</p>
      {(review.sourceOnly||review.kindChanged)&&<p role="status">{review.kindChanged?(locale==='vi'?'Loại biểu đồ thay đổi. ':'Diagram kind changes. '):''}{review.sourceOnly?(locale==='vi'?'Cú pháp chỉ hỗ trợ mã nguồn: không thể chỉnh sửa trực quan. ':'Source-only syntax: visual editing is unavailable. '):''}{locale==='vi'?'Hãy kiểm tra toàn bộ thay thế trước khi áp dụng.':'Review the complete replacement before applying.'}</p>}
      <p>{review.diff.unchangedPrefix} {locale==='vi'?'dòng đầu không đổi':'unchanged leading lines'} · {review.diff.unchangedSuffix} {locale==='vi'?'dòng cuối không đổi. Đoạn thay đổi:':'unchanged trailing lines. Changed span:'}</p>
      <div className="mg-candidate-diff"><div><strong>{t('Before')}</strong><pre>{review.diff.removed||(locale==='vi'?'(trống)':'(empty)')}</pre></div><div><strong>{t('After')}</strong><pre>{review.diff.added||(locale==='vi'?'(trống)':'(empty)')}</pre></div></div>
      <CandidatePreview svg={review.svg} alt={t('Proposed diagram preview')}/>
      <button type="button" disabled={stale||busy||pending||draft!==review.source} onClick={()=>{if(!onApply(review))setError(locale==='vi'?'Bản nháp đã thay đổi hoặc đang bận. Chưa áp dụng gì.':'Draft changed or is busy. Nothing was applied.')}}>{t('Apply reviewed source')}</button>
    </div>}
  </section>
}
