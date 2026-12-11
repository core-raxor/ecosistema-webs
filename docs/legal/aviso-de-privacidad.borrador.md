# Aviso de privacidad — dónde está

El texto del aviso vive ahora en el código, para que las 7 webs muestren exactamente el mismo:

**`packages/legal/src/aviso.ts`**

- Es un borrador basado en la LOPDP del Ecuador, **pendiente de revisión legal**.
- `[DEFINIR …]` = dato que falta; `[VERIFICAR …]` = punto que debe confirmar un abogado.
- Mientras quede alguno, el build de **producción** falla a propósito, para que el aviso no se publique sin revisar. En desarrollo y vista previa se ven resaltados en naranja.
- Para verlo como página: `npm run dev:ixera` y abrir `/aviso-de-privacidad`.
