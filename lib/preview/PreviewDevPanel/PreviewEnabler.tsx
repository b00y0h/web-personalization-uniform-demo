import PreviewSwitch from './PreviewSwitch/PreviewSwitch';
import { RootComponentInstance } from '@uniformdev/canvas';

// Live updates while editing in the Uniform Canvas editor are now handled
// automatically by <UniformComposition />, so no explicit composition-event
// hook is required here anymore.
function PreviewEnabler({ preview }: { preview?: boolean; composition: RootComponentInstance }) {
  return preview ? <PreviewSwitch previewing={preview} /> : null;
}

export default PreviewEnabler;
