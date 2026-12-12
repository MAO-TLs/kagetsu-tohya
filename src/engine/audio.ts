import { assets, audioSePath, audioTrackPath } from "../translation/assets"
import { settings } from "./settings"
import { observe } from "@tsukiweb/common/utils/Observer"
import { asyncDelay } from "@tsukiweb/common/utils/timer"
import { ScriptPlayer } from "engine/ScriptPlayer"
import { splitFirst } from "@tsukiweb/common/utils/utils"
import { createCommands } from "@tsukiweb/common/audio/utils"
import { displayMode } from "app/utils/display";
import { waitLanguageLoad } from "translation/lang";
import { DirectMediaGameAudioManager } from "./DirectMediaGameAudioManager";
import { syncAudioForScreen } from "./audio-screen";

function getUrl(id: string): string {
  if (id.startsWith('"') && id.endsWith('"'))
    id = id.substring(1, id.length-1)
  if (id.startsWith('*')) {
    const trackName = parseInt(id.substring(1)).toString().padStart(2, '0')
    return audioTrackPath(trackName)
  }
  else if (id.includes('/')) {
    const [rootDir, subPath] = splitFirst(id, '/')
    return id
  }
  return audioSePath(id)
}

export const audio = new DirectMediaGameAudioManager(settings, getUrl, assets)

//__________________________________observers___________________________________
// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

// update track source
observe(settings, 'trackSource', audio.clearBuffers.bind(audio, true))

observe(displayMode, 'screen', (screen)=>
  syncAudioForScreen(audio, settings.titleMusic, screen))

waitLanguageLoad().then(async ()=> {
  await asyncDelay(100)
  syncAudioForScreen(audio, settings.titleMusic, displayMode.screen)
});

//___________________________________commands___________________________________
// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

export const commands = {
  ...createCommands(audio),
  
  //Plus-Disc-only custom command
  'wave_wait': (arg: string, _: string, script: ScriptPlayer,
               onFinish: VoidFunction)=> {
    script.audio.looped_se = null
    if (audio.waveVolume * audio.masterVolume > 0) {
      audio.playWave(arg)
      audio.waitWaveEnd().then(onFinish)
      return {
        next: audio.stopWave.bind(audio)
      }
    }
  },
}

//##############################################################################
//#                                   DEBUG                                    #
//##############################################################################

window.audio = audio
