'use strict';
(function(){
const q=new URLSearchParams(location.search).get('lesson'),key=['1','2','3'].includes(q)?q:'1',topicId='edu9-tee-1-1-'+key;
const groups=key==='1'?window.EDU_FIRST_NARRATION:window.EDU_R4_EXTRA_NARRATION[key];
const title=window.EDU_R4_LESSONS[key].title,central=['audio','9','temel-elektrik-elektronik',topicId];
window.EDU_AUDIO_CONTEXT={key,topicId,title,groups,central,centralPath:central.join('/'),sourceFile:key==='1'?'first-narration.js':'extra-narration.js'};
})();