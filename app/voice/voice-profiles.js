'use strict';
(function(){
const voices=Object.freeze(Object.fromEntries([['erkek_1','Erkek 1'],['erkek_2','Erkek 2'],['erkek_3','Erkek 3'],['erkek_4','Erkek 4'],['erkek_5','Erkek 5'],['kadin_1','Kadın 1'],['kadin_2','Kadın 2'],['kadin_3','Kadın 3'],['kadin_4','Kadın 4']]));
const modes=Object.freeze({turbo6:['onnx_turbo_6adim',6,1],studio10:['onnx_studio',10,1.65],studio14:['onnx_studio',14,1.65],studio16:['onnx_studio',16,1.65]});
function profile(voice,mode,speed){if(!Object.hasOwn(voices,voice)||!Object.hasOwn(modes,mode)||!Number.isFinite(speed)||speed<.75||speed>1.30||Math.abs(speed*20-Math.round(speed*20))>1e-7)throw Error('Geçersiz anlatıcı, kalite veya hız.');const [modelPath,steps,cfgScale]=modes[mode];return {voiceKey:voice,voice:voices[voice],mode,modelPath,steps,cfgScale,speed}}
function speaker(cfg,p){const id=cfg.voice_map?.[p.voiceKey];if(!Number.isSafeInteger(id)||id<0||(p.voiceKey==='erkek_4'&&id!==435)||Number(cfg.sample_rate||24000)!==24000)throw Error('Modelde seçilen ses veya 24 kHz doğrulanamadı.');return id}
function fromIntake(m){const mode=Object.keys(modes).find(k=>{const a=modes[k];return a[0]===m.modelPath&&a[1]===m.steps&&a[2]===m.cfgScale});const p=profile(m.voiceKey,mode,m.speed);if(!Number.isSafeInteger(m.speakerId)||m.speakerId<0||(p.voiceKey==='erkek_4'&&m.speakerId!==435))throw Error('Paket ses kimliği geçersiz.');return {...p,speakerId:m.speakerId}}
window.EDU_VOICE_PROFILES={voices,modes,profile,speaker,fromIntake};
})();