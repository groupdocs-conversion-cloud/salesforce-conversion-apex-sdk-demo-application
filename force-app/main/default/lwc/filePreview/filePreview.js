import {LightningElement, api} from 'lwc';
import getPreview from '@salesforce/apex/GDController.getPreview';
import getPreviewByRel from '@salesforce/apex/GDController.getPreviewByRel';

const firstPage = 1;

export default class FilePreview extends LightningElement {
  @api _contentDocumentId;
  @api _rel;
  links;
  startIndex = firstPage;

  get contentDocumentId () {
    return this._contentDocumentId;
  }

  @api
  set contentDocumentId (value) {
    try {
      this.refs.spinner.showSpinner = true;
    } catch (error) {
      console.error("An error occurred:", error?.body?.message);
    } finally {
      this._contentDocumentId = value;
      this.startIndex = firstPage;
      this.fetchPreview(getPreview, { contentDocumentId: this.contentDocumentId });
    }
  }
  
  get rel () {
    return this._rel;
  }

  @api
  set rel (value) {
    try {
      this.refs.spinner.showSpinner = true;
    } catch (error) {
      console.error("An error occurred:", error);
    } finally {
      this._rel = value;
      this.startIndex = firstPage;
      this.fetchPreview(getPreviewByRel, { rel: this.rel });
    }
  }

  get activeLink () {
    if (this.links && this.links?.length > 0) {
      return this.links?.find((link) => link.index === this.startIndex);
    }
    return null;
  }

  onclick (event) {
    switch (event.target.name) {
      case 'previous':
        this.previous();
        break;
      case 'next':
        this.next();
        break;
    }
  }

  previous () {
    if (this.startIndex > 1) {
      this.startIndex = --this.startIndex;
    }

    this.links = JSON.parse(JSON.stringify(this.links));
  }

  next () {
    if (this.startIndex <= this.links.length - 1) {
      this.startIndex = ++this.startIndex;
    }

    this.links = JSON.parse(JSON.stringify(this.links));
  }

  fetchPreview(apiMethod, params) {
    apiMethod(params)
      .then((res) => {
        this.links = JSON.parse(res.links).map((link, index) => ({
          ...link,
          index: index + 1,
        }));
        this.refs.spinner.showSpinner = false;
      })
      .catch((error) => {
        console.error("An error occurred:", error);
        this.fetchPreview(apiMethod, params);
      });
  }
}