import heroGym from '../assets/images/hero-gym.jpg'
import programStrength from '../assets/images/program-strength.jpg'
import programBoxing from '../assets/images/program-boxing.jpg'
import programConditioning from '../assets/images/program-conditioning.jpg'
import programBodybuilding from '../assets/images/program-bodybuilding.jpg'
import programCardio from '../assets/images/program-cardio.jpg'
import trainerMarcus from '../assets/images/trainer-marcus.jpg'
import trainerMaya from '../assets/images/trainer-maya.jpg'
import charKairo from '../assets/images/char-kairo.jpg'
import charRafael from '../assets/images/char-rafael.jpg'
import charNadia from '../assets/images/char-nadia.jpg'
import charDarius from '../assets/images/char-darius.jpg'

export const MEDIA = {
  heroGym,
  heroBoxing: programBoxing,
  strength: programStrength,
  boxing: programBoxing,
  conditioning: programConditioning,
  bodybuilding: programBodybuilding,
  cardio: programCardio,
  trainerMarcus,
  trainerMaya,
  trainerDante: programBoxing,
  trainerDevon: programBodybuilding,
  trainerElena: programCardio,
  charKairo,
  charRafael,
  charNadia,
  charDarius,
}

export function getMedia(key) {
  return MEDIA[key] || heroGym
}
