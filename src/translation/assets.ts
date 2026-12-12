import { observe } from '@tsukiweb/common/utils/Observer'
import { importedImages } from '../engine/imported-images'
import { splitFirst } from "@tsukiweb/common/utils/utils"
import { settings } from "../engine/settings"
import {TrackSourceId, strings} from "./lang"
import { ResolutionId, TextImage } from "@tsukiweb/common/translation/lang"
import { closeBB } from "@tsukiweb/common/utils/Bbcode"
import { AssetsCache } from "@tsukiweb/common/utils/AssetsCache"
import { assetPath, imageFormat } from "@tsukiweb/common/utils/images"
import { WORD_IMAGE_IDS } from "@assets/game/word-images"
import { APP_VERSION } from "../app/utils/constants"
import { isRestrictedSceneImage } from "./media-policy"

export const DEFAULT_ORIGINAL_MEDIA_BASE = "https://ktweb.holofield.fr"
export const originalMediaBase = (
  import.meta.env.VITE_TSUKIWEB_MEDIA_BASE || DEFAULT_ORIGINAL_MEDIA_BASE
).replace(/\/+$/, "")

export const assets = new AssetsCache<{
  'audio': AudioBuffer|undefined
  'graph': string
}>()

observe(importedImages, 'urls', () => assets.clear())

const WORD_IMAGES = new Set<string>(WORD_IMAGE_IDS)

//##############################################################################
//#                                  PRIVATE                                   #
//##############################################################################

//______________________________private functions_______________________________
//------------------------------------------------------------------------------

function textImageToStr(textImg: TextImage): string {
  const {center, top, bottom, bg="#000000"} = textImg
  let [text, vAlign] = center ? [center, 'c'] :
                       top    ? [top   , 't'] :
                       bottom ? [bottom, 'b'] :
                       [null, '']
  if (text) {
    if (Array.isArray(text))
      text = text.map(closeBB).join('\n')
    text = `$${vAlign}\`${text}\``
  }
  return `${bg}${text??""}`
}

function remotePath(path: string, root: "static" | "res"): string {
  if (/^\w+:\/\//.test(path))
    return path
  return `${originalMediaBase}/${root}/${path.replace(/^\.?\//, "")}`
}

//##############################################################################
//#                                   PUBLIC                                   #
//##############################################################################

//_______________________________public functions_______________________________
//------------------------------------------------------------------------------

export function scenesDir() {
  return assetPath(`${strings['scripts-dir']}`)
}

export function spriteSheetImgPath(file: string) {
	return `${remotePath(`flowchart-spritesheets/${file}.${imageFormat}`, "res")}?v=${APP_VERSION}`
}

export function characterImgPath(char: string | null) {
  return remotePath(`chars/${char}.webp`, "res")
}

function audioPath(formats: string|string[], trackName: string) {
  const format = typeof formats == 'string' ? formats : formats[0]
  return remotePath(`${format.replace('%', trackName)}.webm`, "static")
}

export function audioTrackPath(track: string,
                               source: TrackSourceId = settings.trackSource) {
  return audioPath(strings.audio["tracks"][source], track)
}

export function audioSePath(se: string) {
  return audioPath(strings.audio["waves"], se)
}

/**
 * Get the image source from the translation file.
 * @param img id of the image to get its source
 * @param res desired resolution.
 * @returns the requested image's url
 */
export function imageSrc(img: string, res: ResolutionId = "src"): string {
  if (img.startsWith('"') && img.endsWith('"'))
    img = img.substring(1, img.length-1)

  const imported = importedImages.urls[img]
  if (typeof imported === 'string') return imported

  // The MAO release does not redistribute or remotely load the omitted scene
  // artwork. A user-supplied local import still takes precedence above.
  if (isRestrictedSceneImage(img)) return "#000000"

  const [dir, name] = splitFirst(img, '/')
  if (dir === 'word' && name && Object.hasOwn(strings.images.words, name))
    return strings.images.words[name]
  if (!name) throw Error(`Unimplemented image format ${img}`)
  const dirs = strings.images.dir
  const langDir = dirs[img] ?? dirs[""] ?? "./jp/"
  const folder = res === 'thumb' ? 'images_thumb' : 'images'
  return remotePath(`${langDir}${folder}/${img}.${imageFormat}`, "static")
}

/**
 * Get the formatted string that replaces the image.
 * @param img image id to convert
 * @returns the formatted string that replaces the image
 */
export function wordImage(img: string) : string {
  if (img.startsWith("word/"))
    img = img.substring("word/".length)
  if (WORD_IMAGES.has(img)) {
    const subtitle = strings.images["word-subtitles"][img]
    const text = subtitle ? `$b\`${closeBB(`[center]${subtitle}`)}\`` : ""
    return `"word/${img}"${text}`
  }
  const textImage = strings.images.words[img]
  if (!textImage) {
    throw Error(`unknown word-image ${img}`)
  }
  return textImage
}

/**
 * Get the list of formatted strings and delays for the credits.
 * @returns the list of formatted strings and delays
 */
export function credits() : [string, number][] {
  return strings.credits.map(
    ({delay=5600, ...textImage})=> [textImageToStr(textImage), delay]
  )
}
