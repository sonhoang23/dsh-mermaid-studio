import {useEffect,useRef,useState} from 'react'
import type {ConflictReview} from '../core/workspace-conflict'
import {translate} from './studio-preferences'
import type {Locale} from './studio-preferences'
export function WorkspaceConflictEditor({review,busy,stale,onClose,onApply,locale='en'}:{review:ConflictReview;busy:boolean;stale:boolean;onClose:()=>void;onApply:(chosen:string)=>Promise<boolean>;locale?:Locale}){
  const t=(key:Parameters<typeof translate>[1])=>translate(locale,key)
  const [chosen,setChosen]=useState(review.merge.kind==='overlap'?'':review.merge.source)
  const [selected,setSelected]=useState(review.merge.kind!=='overlap')
  const sectionRef=useRef<HTMLElement>(null),editorRef=useRef<HTMLTextAreaElement>(null)
  useEffect(()=>{(busy||stale?sectionRef.current:editorRef.current)?.focus({preventScroll:true})},[])
  return <section ref={sectionRef} tabIndex={-1} className="mg-candidate" aria-label={t('Workspace conflict review')}>
    <div className="mg-panel-heading"><strong>{t('Workspace conflict review')}</strong><button type="button" disabled={busy} onClick={onClose}>{t('Cancel conflict review')}</button></div>
    <p>{locale==='vi'?'So sánh bản gốc đã lưu, tệp trên đĩa hiện tại và bản nháp của bạn. Áp dụng bản gộp chỉ cập nhật bản nháp và bản gốc cục bộ. Lưu vẫn tách biệt và kiểm tra lại đĩa.':'Compare the saved baseline, current disk and your draft. Adopting a resolution updates only the local draft and baseline. Save remains separate and checks the disk again.'}</p>
    {stale&&<p role="alert">{t('Local draft or baseline changed. Reopen conflict review.')}</p>}
    <div className="mg-candidate-diff">
      <div><strong>{t('Original baseline')}</strong><pre>{review.original.content}</pre></div>
      <div><strong>{t('Current disk')}</strong><pre>{review.disk.content}</pre></div>
      <div><strong>{t('Your draft')}</strong><pre>{review.draft}</pre></div>
    </div>
    <p role="status">{review.merge.kind==='overlap'?(locale==='vi'?'Các thay đổi chồng chéo. Hãy chọn một phiên bản hoặc tự gộp thủ công.':'Changes overlap. Choose a version explicitly or enter a manual merge.'):review.merge.kind==='disjoint'?(locale==='vi'?'Đã gộp các thay đổi không chồng chéo. Hãy kiểm tra bản gộp đề xuất.':'Non-overlapping line changes combined. Review the proposed merge.'):(locale==='vi'?'Không có thay đổi nội dung chồng chéo. Hãy kiểm tra bản nháp đề xuất.':'No overlapping content changes. Review the proposed draft.')}</p>
    <div className="mg-actions">
      <button type="button" disabled={busy||stale} onClick={()=>{setChosen(review.disk.content);setSelected(true)}}>{t('Use disk version')}</button>
      <button type="button" disabled={busy||stale} onClick={()=>{if(window.confirm(locale==='vi'?'Dùng bản nháp của bạn thay cho nội dung trên đĩa? Đĩa chỉ thay đổi nếu bạn nhấn Lưu sau đó.':'Use your draft instead of the current disk content? Disk will only change if you subsequently Save.')){setChosen(review.draft);setSelected(true)}}}>{t('Use my draft')}</button>
    </div>
    <label className="mg-candidate-label">{t('Resolved Mermaid source')}<textarea ref={editorRef} rows={5} maxLength={100000} disabled={busy||stale} value={chosen} onChange={e=>{setChosen(e.target.value);setSelected(true)}}/></label>
    <button type="button" disabled={busy||stale||!selected} onClick={()=>void onApply(chosen)}>{t('Adopt resolved draft')}</button>
  </section>
}
