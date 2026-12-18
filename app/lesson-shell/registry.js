'use strict';
// Transitional topic adapters: original lesson engines, audio, CGI and save paths remain unchanged.
window.EDU_LESSON_SHELL_REGISTRY=Object.freeze([
  // Approved 4.1.1 UI and pilot retain their original content/runtime.
  {id:'edu9-tee-4-1',title:'4.1 · Elektrik devreleri',path:'../../review/r125/app/simple/unit41.html?lesson=intro'},
  {id:'edu9-tee-4-1-1',title:'4.1.1 · Elektrik devre elemanları',path:'../../review/r125/app/simple/unit41.html?lesson=elements'},
  {id:'edu9-tee-4-1-2',title:'4.1.2 · Elektrik devre çeşitleri',path:'../../review/r125/app/simple/unit41.html?lesson=types'},
  {id:'edu9-tee-4-7',title:'4.7 · Enerji ölçümleri',path:'../../review/r125/app/simple/index.html'},
  {
    "id": "batch:elements",
    "title": "4.1.1 · Elektrik devre elemanları (onaylı altın UI)",
    "path": "../../review/r125/app/simple/unit41.html?lesson=elements"
  },
  {
    "id": "batch:types",
    "title": "batch · types",
    "path": "../batch/lesson.html?lesson=types"
  },
  {
    "id": "batch:quantities",
    "title": "batch · quantities",
    "path": "../batch/lesson.html?lesson=quantities"
  },
  {
    "id": "batch:meters",
    "title": "batch · meters",
    "path": "../batch/lesson.html?lesson=meters"
  },
  {
    "id": "batch:terms",
    "title": "batch · terms",
    "path": "../batch/lesson.html?lesson=terms"
  },
  {
    "id": "batch:hook",
    "title": "batch · hook",
    "path": "../batch/lesson.html?lesson=hook"
  },
  {
    "id": "batch:clamp",
    "title": "batch · clamp",
    "path": "../batch/lesson.html?lesson=clamp"
  },
  {
    "id": "batch:stand",
    "title": "batch · stand",
    "path": "../batch/lesson.html?lesson=stand"
  },
  {
    "id": "batch:review",
    "title": "batch · review",
    "path": "../batch/lesson.html?lesson=review"
  },
  {
    "id": "batch:five",
    "title": "batch · five",
    "path": "../batch/lesson.html?lesson=five"
  },
  {
    "id": "measurement:volt",
    "title": "measurement · volt",
    "path": "../measurement/lesson.html?lesson=volt"
  },
  {
    "id": "measurement:amp",
    "title": "measurement · amp",
    "path": "../measurement/lesson.html?lesson=amp"
  },
  {
    "id": "measurement:units",
    "title": "measurement · units",
    "path": "../measurement/lesson.html?lesson=units"
  },
  {
    "id": "measurement:clamp",
    "title": "measurement · clamp",
    "path": "../measurement/lesson.html?lesson=clamp"
  },
  {
    "id": "measurement:freq",
    "title": "measurement · freq",
    "path": "../measurement/lesson.html?lesson=freq"
  },
  {
    "id": "measurement:watt",
    "title": "measurement · watt",
    "path": "../measurement/lesson.html?lesson=watt"
  },
  {
    "id": "measurement:cos",
    "title": "measurement · cos",
    "path": "../measurement/lesson.html?lesson=cos"
  },
  {
    "id": "measurement:energy",
    "title": "measurement · energy",
    "path": "../measurement/lesson.html?lesson=energy"
  },
  {
    "id": "installation:structure",
    "title": "installation · structure",
    "path": "../installation/lesson.html?lesson=structure"
  },
  {
    "id": "installation:types",
    "title": "installation · types",
    "path": "../installation/lesson.html?lesson=types"
  },
  {
    "id": "installation:tools",
    "title": "installation · tools",
    "path": "../installation/lesson.html?lesson=tools"
  },
  {
    "id": "installation:joints",
    "title": "installation · joints",
    "path": "../installation/lesson.html?lesson=joints"
  },
  {
    "id": "installation:review",
    "title": "installation · review",
    "path": "../installation/lesson.html?lesson=review"
  },
  {
    "id": "bell:weak",
    "title": "bell · weak",
    "path": "../bell/lesson.html?lesson=weak"
  },
  {
    "id": "bell:trafo",
    "title": "bell · trafo",
    "path": "../bell/lesson.html?lesson=trafo"
  },
  {
    "id": "bell:fuse",
    "title": "bell · fuse",
    "path": "../bell/lesson.html?lesson=fuse"
  },
  {
    "id": "bell:button",
    "title": "bell · button",
    "path": "../bell/lesson.html?lesson=button"
  },
  {
    "id": "bell:bell",
    "title": "bell · bell",
    "path": "../bell/lesson.html?lesson=bell"
  },
  {
    "id": "bell:lock",
    "title": "bell · lock",
    "path": "../bell/lesson.html?lesson=lock"
  },
  {
    "id": "bell:intercom",
    "title": "bell · intercom",
    "path": "../bell/lesson.html?lesson=intercom"
  },
  {
    "id": "bell:mount",
    "title": "bell · mount",
    "path": "../bell/lesson.html?lesson=mount"
  },
  {
    "id": "bell:drawing",
    "title": "bell · drawing",
    "path": "../bell/lesson.html?lesson=drawing"
  },
  {
    "id": "bell:basic",
    "title": "bell · basic",
    "path": "../bell/lesson.html?lesson=basic"
  },
  {
    "id": "bell:building",
    "title": "bell · building",
    "path": "../bell/lesson.html?lesson=building"
  },
  {
    "id": "lighting:distribution",
    "title": "lighting · distribution",
    "path": "../lighting/lesson.html?lesson=distribution"
  },
  {
    "id": "lighting:breaker",
    "title": "lighting · breaker",
    "path": "../lighting/lesson.html?lesson=breaker"
  },
  {
    "id": "lighting:rcd",
    "title": "lighting · rcd",
    "path": "../lighting/lesson.html?lesson=rcd"
  },
  {
    "id": "lighting:switches",
    "title": "lighting · switches",
    "path": "../lighting/lesson.html?lesson=switches"
  },
  {
    "id": "lighting:plug",
    "title": "lighting · plug",
    "path": "../lighting/lesson.html?lesson=plug"
  },
  {
    "id": "lighting:socket",
    "title": "lighting · socket",
    "path": "../lighting/lesson.html?lesson=socket"
  },
  {
    "id": "lighting:holder",
    "title": "lighting · holder",
    "path": "../lighting/lesson.html?lesson=holder"
  },
  {
    "id": "lighting:fixture",
    "title": "lighting · fixture",
    "path": "../lighting/lesson.html?lesson=fixture"
  },
  {
    "id": "lighting:led",
    "title": "lighting · led",
    "path": "../lighting/lesson.html?lesson=led"
  },
  {
    "id": "lighting:impulse",
    "title": "lighting · impulse",
    "path": "../lighting/lesson.html?lesson=impulse"
  },
  {
    "id": "lighting:video",
    "title": "lighting · video",
    "path": "../lighting/lesson.html?lesson=video"
  },
  {
    "id": "light-lab:earth",
    "title": "light-lab · earth",
    "path": "../light-lab/lesson.html?lesson=earth"
  },
  {
    "id": "light-lab:drawing",
    "title": "light-lab · drawing",
    "path": "../light-lab/lesson.html?lesson=drawing"
  },
  {
    "id": "light-lab:symbols",
    "title": "light-lab · symbols",
    "path": "../light-lab/lesson.html?lesson=symbols"
  },
  {
    "id": "light-lab:single",
    "title": "light-lab · single",
    "path": "../light-lab/lesson.html?lesson=single"
  },
  {
    "id": "light-lab:dual",
    "title": "light-lab · dual",
    "path": "../light-lab/lesson.html?lesson=dual"
  },
  {
    "id": "power-supply:chain",
    "title": "power-supply · chain",
    "path": "../power-supply/lesson.html?lesson=chain"
  },
  {
    "id": "power-supply:rect",
    "title": "power-supply · rect",
    "path": "../power-supply/lesson.html?lesson=rect"
  },
  {
    "id": "power-supply:filter",
    "title": "power-supply · filter",
    "path": "../power-supply/lesson.html?lesson=filter"
  },
  {
    "id": "power-supply:reg",
    "title": "power-supply · reg",
    "path": "../power-supply/lesson.html?lesson=reg"
  },
  {
    "id": "power-supply:series",
    "title": "power-supply · series",
    "path": "../power-supply/lesson.html?lesson=series"
  },
  {
    "id": "power-supply:ic",
    "title": "power-supply · ic",
    "path": "../power-supply/lesson.html?lesson=ic"
  }
].map(x=>Object.freeze(x)));
