import {LightningElement} from 'lwc';
import sendDocument from "@salesforce/apex/GDController.sendDocument";

export default class FileUpload extends LightningElement {
  
  onuploadfinished (event) {
    this.refs.spinner.showSpinner = true;
    const uploadedFile = event.detail.files[0];
    this.documentId = uploadedFile.documentId;
    this.syncFile();
  }

  syncFile () {
    sendDocument({contentDocumentId: this.documentId})
      .then((res) => {
        this.dispatchEvent(new CustomEvent('uploadfinished', {
          detail: res
        }));
        this.refs.spinner.showSpinner = false;
      })
      .catch((error) => {
        console.error("An error occurred:", error?.body?.message);
        this.syncFile();
      })
  }
}