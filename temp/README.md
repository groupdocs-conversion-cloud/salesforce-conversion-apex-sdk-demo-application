# Salesforce Document Converter – GroupDocs.Conversion Cloud Demo

[![Salesforce](https://img.shields.io/badge/Salesforce-00A1E0?style=for-the-badge&logo=Salesforce&logoColor=white)](https://www.salesforce.com)
[![GroupDocs.Conversion Cloud](https://img.shields.io/badge/GroupDocs.Conversion%20Cloud-2865E0?style=for-the-badge&logo=cloud&logoColor=white)](https://products.groupdocs.cloud/conversion/)
[![AppExchange](https://img.shields.io/badge/AppExchange-Converter%20PDF-00A1E0?style=for-the-badge)](https://appexchange.salesforce.com/appxListingDetail?listingId=a01f33f8-8539-465d-be77-7067b5e6364a)

**Use GroupDocs.Conversion Cloud directly in Salesforce** for high-fidelity document conversion. This repository is a demo application and reference implementation for integrating the **GroupDocs Conversion Cloud APEX SDK** and REST API into Salesforce, enabling **Salesforce document converter** capabilities for 80+ file formats (PDF, Word, Excel, PowerPoint, images, CAD, and more) without leaving your org.

---

## 🚀 Free Salesforce AppExchange Component: Converter PDF

Get document conversion in Salesforce in minutes with the free AppExchange app:

**[► Converter PDF – Document Converter API (GroupDocs.Conversion) on AppExchange](https://appexchange.salesforce.com/appxListingDetail?listingId=a01f33f8-8539-465d-be77-7067b5e6364a)**

Install the **Converter PDF** component from the Salesforce AppExchange to convert documents (e.g. Word to PDF, Excel to PDF) from within Salesforce using GroupDocs.Conversion Cloud — no code required for basic use.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [GroupDocs Conversion Cloud APEX SDK](#-groupdocs-conversion-cloud-apex-sdk)
- [Features](#-features)
- [Useful Links & Resources](#-useful-links--resources)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [License](#-license)

---

## 📖 Overview

**GroupDocs.Conversion Cloud** is an enterprise-grade REST API for document conversion. This demo shows how to use it from **Salesforce** via **APEX** (HTTP callouts) or with the **GroupDocs Conversion Cloud APEX SDK** patterns, so you can:

- Convert documents (DOCX, XLSX, PPTX, PDF, images, etc.) from within Salesforce.
- Build custom flows, Lightning components, or automation that call the Conversion Cloud API.
- Leverage 80+ supported formats with high fidelity and no local installs.

**Keywords:** *Salesforce document converter*, *APEX SDK*, *GroupDocs Conversion Cloud*, *document conversion API*, *Salesforce file conversion*.

---

## 🔧 GroupDocs Conversion Cloud APEX SDK

Integrate **GroupDocs.Conversion Cloud** into your Salesforce org using:

- **REST API from APEX** — Call the [Conversion Cloud REST API](https://reference.groupdocs.cloud/conversion/) via APEX `HttpRequest` / `HttpResponse` (or a wrapper class) for full control.
- **APEX SDK** — Use or extend the **GroupDocs Conversion Cloud APEX SDK** patterns provided in this demo (APEX classes and Lightning components) to standardize authentication, request building, and response handling.

**API Reference (REST):** [GroupDocs.Conversion Cloud REST API Reference](https://reference.groupdocs.cloud/conversion/)  
**Documentation:** [GroupDocs.Conversion Cloud Docs](https://docs.groupdocs.cloud/conversion/) — authentication, endpoints, and integration guides.

Authentication uses **Client ID** and **Client Secret** from the [GroupDocs Cloud Dashboard](https://dashboard.groupdocs.cloud/applications). Store them in Named Credentials or Custom Settings and use them in your APEX SDK or callout logic.

---

## ✨ Features

| Feature | Description |
|--------|-------------|
| **80+ formats** | DOCX, PDF, XLSX, PPTX, HTML, images, CAD, and more. |
| **High fidelity** | Preserve layout, fonts, and metadata. |
| **Salesforce-native** | Run conversions from APEX, Flows, or Lightning. |
| **No local software** | Cloud API — no servers or installs in your org. |
| **Free AppExchange app** | [Converter PDF](https://appexchange.salesforce.com/appxListingDetail?listingId=a01f33f8-8539-465d-be77-7067b5e6364a) for quick deployment. |

---

## 🔗 Useful Links & Resources

| Resource | Link |
|----------|------|
| **Product page** | [GroupDocs.Conversion Cloud](https://products.groupdocs.cloud/conversion/) |
| **Documentation** | [GroupDocs.Conversion Cloud Docs](https://docs.groupdocs.cloud/conversion/) |
| **REST API reference** | [API Reference](https://reference.groupdocs.cloud/conversion/) |
| **Live demos** | [GroupDocs.Conversion Apps](https://products.groupdocs.app/conversion/family) |
| **Blog** | [GroupDocs.Conversion Cloud Blog](https://blog.groupdocs.cloud/categories/groupdocs.conversion-cloud-product-family) |
| **Support forum** | [GroupDocs Cloud Forum – Conversion](https://forum.groupdocs.cloud/c/conversion/11) |
| **Free trial** | [Get a temporary license](https://purchase.groupdocs.cloud/cloud/trial/) |
| **Search & code** | [GroupDocs Cloud Search](https://search.groupdocs.cloud/) |

---

## 🛠 Getting Started

1. **Option A – Use the free app**  
   Install [Converter PDF from AppExchange](https://appexchange.salesforce.com/appxListingDetail?listingId=a01f33f8-8539-465d-be77-7067b5e6364a) and configure your GroupDocs Cloud credentials.

2. **Option B – Use this demo / APEX SDK**  
   - Clone this repository.  
   - Deploy to your Salesforce org (e.g. via SFDX or your CI/CD).  
   - Create a Named Credential or Custom Settings for your GroupDocs Cloud **Client ID** and **Client Secret** from [Dashboard](https://dashboard.groupdocs.cloud/applications).  
   - Extend the included APEX and LWC components to call the [Conversion Cloud REST API](https://reference.groupdocs.cloud/conversion/) for your use cases.

3. **Credentials**  
   Get **Client ID** and **Client Secret** from [GroupDocs Cloud Dashboard](https://dashboard.groupdocs.cloud/applications). For a full-feature trial, use [GroupDocs Cloud temporary license](https://purchase.groupdocs.cloud/cloud/trial/).

---

## 📁 Project Structure

```
force-app/
├── main/default/
│   ├── classes/          # APEX controllers (e.g. DemoController)
│   └── lwc/               # Lightning Web Components
└── test/default/classes/ # APEX tests
config/                    # Scratch org and project config
manifest/                  # package.xml for deployment
```

---

## 📄 License

See [LICENSE](LICENSE) in this repository.

---

## 🏷 Tags

`salesforce` `salesforce-document-converter` `apex-sdk` `groupdocs-conversion-cloud` `document-conversion` `file-converter-api` `pdf-converter` `word-to-pdf` `excel-to-pdf` `lightning` `apex` `appexchange` `converter-pdf`
