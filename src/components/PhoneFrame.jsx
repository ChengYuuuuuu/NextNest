import {useEffect,useState} from 'react';

function getPhoneScale(){
  if(typeof window==='undefined')return 1;
  const isMobile=window.innerWidth<=600||(
    window.matchMedia('(pointer: coarse)').matches&&window.innerWidth<=1024
  );
  if(isMobile)return 1;
  return Math.min(1,(window.innerHeight-20)/872,(window.innerWidth-20)/413);
}

export default function PhoneFrame({children}){
  const [scale,setScale]=useState(getPhoneScale);
  useEffect(()=>{
    const resize=()=>setScale(getPhoneScale());
    window.addEventListener('resize',resize);
    resize();
    return()=>window.removeEventListener('resize',resize);
  },[]);
  return <main className="desktop-stage"><section className="phone" style={{'--phone-scale':scale}}><div className="island"/><div className="screen">{children}</div></section></main>
}
