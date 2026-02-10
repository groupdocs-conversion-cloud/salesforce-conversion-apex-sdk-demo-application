import {LightningElement, api} from 'lwc';
import getPreviewImage from '@salesforce/apex/GDController.getPreviewImage';

export default class FilePreviewItem extends LightningElement {
  _rel;
  imageUrl;

  get rel () {
    return this._rel;
  }

  @api
  set rel (value) {
    try {
      this.refs.spinner.showSpinner = true;
    } catch (error) {
      console.error("An error occurred:", error?.body?.message);
    } finally {
      if (value) {
        this._rel = value;
        this.provideImageUrl();
      } else {
        this._rel = null;
        this.imageUrl = null;
      }
    }
  }

  provideImageUrl () {
    getPreviewImage({rel: this.rel})
      .then((res) => {
        this.imageUrl = `data:image/png;base64,${res}`;
        this.refs.spinner.showSpinner = false;
      })
      .catch((error) => {
        console.error("An error occurred:", error?.body?.message);
        this.imageUrl = null;
        this.provideImageUrl();
      });
  }
}