import { Feature } from 'toolkit/extension/features/feature';

export class AccountsMemoWrap extends Feature {
    injectCSS() {
        return require('./index.css');
    }
}
