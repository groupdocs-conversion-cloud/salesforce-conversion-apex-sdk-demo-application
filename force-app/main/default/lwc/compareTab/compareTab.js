import {LightningElement} from 'lwc';

export default class CompareTab extends LightningElement {
  contentDocumentIdSource;
  contentDocumentIdTarget;
  showFileSelector = true;

  get isCompareDisabled () {
    return !this.contentDocumentIdSource || !this.contentDocumentIdTarget;
  }

  addSource (event) {
    this.contentDocumentIdSource = event.detail;
  }

  addTarget (event) {
    this.contentDocumentIdTarget = event.detail;
  }

  compareFiles () {
    this.refs.compare.contentDocumentIdSource = this.contentDocumentIdSource;
    this.refs.compare.contentDocumentIdTarget = this.contentDocumentIdTarget
  }

  onrun () {
    this.showFileSelector = false;
  }
}