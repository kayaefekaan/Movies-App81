import { Dimensions } from 'react-native';
const { width: W, height: H } = Dimensions.get('window');
const LOGO_ANIM = Math.min(W * 0.72, 280);
export { W, H, LOGO_ANIM };
