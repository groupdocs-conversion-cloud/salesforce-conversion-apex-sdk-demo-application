import {LightningElement, api} from 'lwc';

export default class SpinnerDisplay extends LightningElement {
    @api showSpinner = false;
    @api size = 'large';
}
