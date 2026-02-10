import {LightningElement, api} from 'lwc';
import {NavigationMixin} from "lightning/navigation";
import {ShowToastEvent} from 'lightning/platformShowToastEvent';

import compare from '@salesforce/apex/GDController.compare';
import getDownloadFileByRel from '@salesforce/apex/GDController.getDownloadFileByRel';
import saveFileByRel from '@salesforce/apex/GDController.saveFileByRel';

export default class FileCompare extends NavigationMixin(LightningElement) {
  _contentDocumentIdSource;
  _contentDocumentIdTarget;
  savedFileDisabled = false;
  compareResult;
  rel;

  get contentDocumentIdSource () {
    return this._contentDocumentIdSource;
  }

  @api
  set contentDocumentIdSource (value) {
    this._contentDocumentIdSource = value;
    this.runCompare();
  }

  @api
  set contentDocumentIdTarget (value) {
    this._contentDocumentIdTarget = value;
    this.runCompare();
  }

  get contentDocumentIdTarget () {
    return this._contentDocumentIdTarget;
  }

  runCompare () {
    if (this.contentDocumentIdSource && this.contentDocumentIdTarget) {
      this.refs.spinner.showSpinner = true;
      this.dispatchEvent(new CustomEvent('run'));

      this.compare();
    }
  }

  compare () {
    compare({
      contentDocumentIdSource: this.contentDocumentIdSource,
      contentDocumentIdTarget: this.contentDocumentIdTarget
    }).then((res) => {
      this.compareResult = JSON.parse(res?.link);
      this.rel = this.compareResult?.rel;
      this.refs.spinner.showSpinner = false;
    }).catch((error) => {
      console.log(error);
      this.compare();
    })
  }

  onclick (event) {
    this.refs.spinner.showSpinner = true;
    switch (event.target.name) {
      case 'back':
        this.goBack();
        break;
      case 'save':
        this.save();
        break;
      case 'download':
        this.download();
        break;
    }
  }

  goBack () {
    this [NavigationMixin.Navigate]({
      type: 'standard__navItemPage',
      attributes: {
        apiName: 'Compare'
      }
    })
  }

  save () {
    console.log('Saving the file', this.rel);
    saveFileByRel({rel: this.rel})
      .then((res) => {
        console.log(res);
        this.showToast('Success', 'File saved successfully', 'success');
        this.refs.spinner.showSpinner = false;
        this.savedFileDisabled = true;
      }).catch((error) => {
      console.log(error);
      this.save();
    })
  }

  download () {
    console.log('Downloading the file', this.rel);
    getDownloadFileByRel({rel: this.rel})
      .then((res) => {
        console.log(res);

        try {
          this.downloadFileFromBlob(res?.blob, res?.fileName);
        } catch (error) {
          console.error("An error occurred:", error.message);
          console.error("Stack trace:", error.stack);
        }

        this.refs.spinner.showSpinner = false;
      }).catch((error) => {
      console.log(error);
      this.download();
    })
  }

  downloadFileFromBlob (base64, filename) {
    let a = window.document.createElement("a");
    a.href = `data:application/octet-stream;base64,${base64}`;
    a.download = filename;
    a.click();
  }

  showToast (title, message, variant) {
    const event = new ShowToastEvent({
      title: title,
      message: message,
      variant: variant
    });
    this.dispatchEvent(event);
  }
}