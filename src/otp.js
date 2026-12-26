// RFC 6238. Use a fresh 160-bit Base32 seed, 6 digits and 30-second steps.
export async function verifyStep(seed,code,now=Date.now()){
  if(!/^[A-Z2-7]{32}$/.test(seed)||!/^\d{6}$/.test(code))return null
  const bytes=[]
  let value=0,bits=0
  for(const c of seed){
    value=(value<<5)|"ABCDEFGHIJKLMNOPQRSTUVWXYZ234567".indexOf(c)
    bits+=5
    if(bits>=8){bits-=8;bytes.push((value>>>bits)&255)}
  }
  const key=await crypto.subtle.importKey("raw",new Uint8Array(bytes),{name:"HMAC",hash:"SHA-1"},false,["sign"])
  const current=Math.floor(now/30000)
  const enc=new TextEncoder()
  for(const step of [current,current-1]){
    const counter=new DataView(new ArrayBuffer(8))
    counter.setBigUint64(0,BigInt(step))
    const mac=new DataView(await crypto.subtle.sign("HMAC",key,counter))
    const binary=mac.getUint32(mac.getUint8(19)&15)&0x7fffffff
    const expected=String(binary%1000000).padStart(6,"0")
    if(crypto.subtle.timingSafeEqual(enc.encode(code),enc.encode(expected)))return step
  }
  return null
}
