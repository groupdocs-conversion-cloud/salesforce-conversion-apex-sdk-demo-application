import {LightningElement} from 'lwc';

import {NavigationMixin} from 'lightning/navigation';

const logoColor = '#22BAE6'

const compare = 'compare';
const convert = 'convert';
const watermark = 'watermark';
const generic = 'generic';

export default class HomeTab extends NavigationMixin(LightningElement) {
  colorOfFill = logoColor

  navigateToWebPage () {
    this[NavigationMixin.Navigate]({
      type: "standard__webPage",
      attributes: {
        url: "https://github.com/groupdocs-comparison-cloud"
      }
    });
  }

  navigateToTab (tabApiName) {
    this [NavigationMixin.Navigate]({
      type: 'standard__navItemPage',
      attributes: {
        apiName: tabApiName
      }
    })
  }

  onSelectCategory (event) {
    const name = event.currentTarget.dataset.name;
    switch (name) {
      case compare:
        this.navigateToTab('Compare');
        break;
      case convert:
        break;
      case watermark:
        break;
      case generic:
        break;
      default:
    }
  }
}