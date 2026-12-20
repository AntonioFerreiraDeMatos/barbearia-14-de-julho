/**
 * Recursos de animação do motion (animações, gestos, arrastar e layoutId).
 * Fica num arquivo separado para virar um chunk próprio, baixado logo depois
 * da página aparecer, em vez de pesar no JavaScript inicial (ver LazyMotion no App).
 * domMax (e não domAnimation) porque o site usa `drag` e `layoutId`.
 */
import { domMax } from 'motion/react'

export default domMax
