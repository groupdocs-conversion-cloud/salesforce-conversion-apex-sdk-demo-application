import {LightningElement, api, wire} from 'lwc';
import {refreshApex} from '@salesforce/apex';

import getFileOptions from '@salesforce/apex/GDController.getFileOptions';

export default class FileSelector extends LightningElement {
  @api title = 'Select File';
  fileOptions;
  contentDocumentId = null;
  optionsWire;

  @wire(getFileOptions)
  getFileOptions (response) {
    const {error, data} = this.optionsWire = response;

    if (data) {
      this.fileOptions = data;
      console.log('getFileOptions', this.fileOptions);
    } else if (error) {
      console.error("An error occurred:", error?.body?.message);
    }
  }

  async onchange (event) {
    await this.clearDocumentId();
    this.contentDocumentId = event.detail.value;
    this.chanheIt();
  }

  onuploadfinished (event) {
    console.log('onuploadfinished', event.detail);
    refreshApex(this.optionsWire);
    this.contentDocumentId = event.detail.contentDocumentId;
    this.chanheIt();
  }

  clearDocumentId () {
    console.log('clearDocumentId');
    this.contentDocumentId = null;
    this.chanheIt();
  }

  chanheIt () {
    this.dispatchEvent(new CustomEvent('change', {
      detail: this.contentDocumentId
    }));
  }
}