import {useEffect,useState} from 'react';
import {Pause,Play} from 'lucide-react';
import '../delivery-thinking.css';

export function DeliveryThinking({onCancel}:{onCancel?:()=>void}){
 const [paused,setPaused]=useState(false),[takingLong,setTakingLong]=useState(false);
 useEffect(()=>{const timer=setTimeout(()=>setTakingLong(true),15000);return()=>clearTimeout(timer)},[]);
 return <div className={`delivery-thinking${paused?' is-paused':''}`}>
  <div className="delivery-scene" aria-hidden="true">
   <svg viewBox="0 0 240 132" fill="none">
    <ellipse cx="123" cy="113" rx="66" ry="6" fill="#E9DCD8"/>
    <g className="delivery-scenery" stroke="#D9CBC0" strokeWidth="2" strokeLinecap="round"><path d="M12 39h18m7 0h5M180 25h23m8 0h4M198 72h24"/><path d="M10 107h38m138 0h43"/></g>
    <g className="delivery-rider">
     <g className="delivery-wheel delivery-wheel-back"><circle cx="79" cy="102" r="16" fill="#493B40"/><circle cx="79" cy="102" r="9" fill="#FFF9F1"/><path d="M79 95v14m-7-7h14" stroke="#C6AAA7" strokeWidth="2.5"/></g>
     <g className="delivery-wheel delivery-wheel-front"><circle cx="170" cy="102" r="16" fill="#493B40"/><circle cx="170" cy="102" r="9" fill="#FFF9F1"/><path d="M170 95v14m-7-7h14" stroke="#C6AAA7" strokeWidth="2.5"/></g>
     <path d="M57 90c0-10 8-18 18-18h35l14 18h22l9-31h12l9 29c-18-5-27 1-31 13H99c-2-13-15-19-27-12l-15 1Z" fill="#92253D"/>
     <path d="M154 61h12l6 23-18 3 0-26Z" fill="#BD5365"/>
     <path d="M154 60l-5-10h-13" stroke="#493B40" strokeWidth="5" strokeLinecap="round"/>
     <path d="M165 58h6a5 5 0 0 1 0 10h-4" fill="#F5CB75"/>
     <path d="M92 73h28" stroke="#493B40" strokeWidth="7" strokeLinecap="round"/>
     <path d="M106 67l19 11-8 15h18" stroke="#4C6556" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
     <path d="M115 39c-10 4-15 14-16 28l24 4 5-25-13-7Z" fill="#6E8865"/>
     <path d="M120 48l10 12 17-7" stroke="#6E8865" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
     <circle cx="148" cy="53" r="4" fill="#E9B697"/>
     <path d="M109 22h24v10c0 8-5 13-12 13-7 0-12-6-12-13V22Z" fill="#F0C8A5"/>
     <path d="M104 25c0-11 7-18 17-18s18 8 18 18h-35Z" fill="#92253D"/>
     <path d="M107 25h33" stroke="#493B40" strokeWidth="3" strokeLinecap="round"/>
     <path d="M118 12c-4 1-6 4-7 7" stroke="#D99AA2" strokeWidth="3" strokeLinecap="round"/>
     <circle cx="131" cy="31" r="1.6" fill="#493B40"/>
     <path d="M124 37c2 2 4 2 6 0" stroke="#AD6F60" strokeWidth="1.8" strokeLinecap="round"/>
     <rect x="48" y="42" width="43" height="34" rx="6" fill="#F3DBB9" stroke="#C7A67C" strokeWidth="1.5"/>
     <path d="M49 51h41" stroke="#C7A67C" strokeWidth="1.5"/>
     <path d="M68 44c-8-2-10-11-5-14 3 0 5 3 6 6-1-9 3-14 7-11 5 4 0 13-5 19" fill="#6E8865"/>
     <rect x="58" y="56" width="23" height="14" rx="4" fill="#FFF9F1"/>
     <text x="69.5" y="66" textAnchor="middle" fill="#92253D" fontSize="8" fontWeight="700">김치</text>
     <path d="M67 80h17" stroke="#E9A8B0" strokeWidth="3" strokeLinecap="round"/>
    </g>
    <g className="delivery-road" stroke="#C6B3AA" strokeWidth="2" strokeLinecap="round"><path d="M-60 124h24M0 124h24M60 124h24M120 124h24M180 124h24M240 124h24M300 124h24"/></g>
   </svg>
  </div>
  <div className="delivery-copy" role="status" aria-live="polite">
   <span className="delivery-eyebrow">임진강김치 · 답변 준비 중</span>
   <strong>답변 배달 가는 중<span className="delivery-dots" aria-hidden="true"><i/><i/><i/></span></strong>
   <p>{takingLong?'조금 더 시간이 걸리고 있어요. 잠시만 기다려 주세요.':'궁금한 내용을 정리해서 가져올게요.'}</p>
  </div>
  <div className="delivery-controls"><button type="button" className="delivery-motion" aria-label={paused?'대기 애니메이션 재생':'대기 애니메이션 일시정지'} onClick={()=>setPaused(value=>!value)}>{paused?<Play size={13}/>:<Pause size={13}/>}</button>{onCancel&&<button type="button" className="delivery-cancel" onClick={onCancel}>대기 취소</button>}</div>
 </div>;
}
