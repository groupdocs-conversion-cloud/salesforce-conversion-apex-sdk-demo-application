# GroupDocs.Conversion Cloud – Salesforce APEX SDK Demo

[![Salesforce](https://img.shields.io/badge/Salesforce-00A1E0?style=for-the-badge&logo=Salesforce&logoColor=white)](https://www.salesforce.com)
[![APEX](https://img.shields.io/badge/APEX-SDK-00A1E0?style=for-the-badge&logo=Salesforce&logoColor=white)](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/)
[![GroupDocs.Conversion Cloud](https://img.shields.io/badge/GroupDocs.Conversion%20Cloud-2865E0?style=for-the-badge&logo=cloud&logoColor=white)](https://products.groupdocs.cloud/conversion/)

This repository is a **reference implementation** that shows how to use the **native APEX SDK** to integrate **GroupDocs.Conversion Cloud** with **Salesforce**. It uses **only APEX** and the GroupDocs Cloud REST API—no Salesforce UI components, Lightning Web Components, or AppExchange packages. You get a clean, code-first demo of calling the Conversion Cloud from **Salesforce APEX** for document conversion (PDF, Word, Excel, PowerPoint, images, and 80+ formats).

**Keywords:** *Salesforce APEX SDK*, *GroupDocs Conversion Cloud*, *Salesforce document conversion*, *APEX REST API*, *document conversion API*, *file conversion Salesforce*, *APEX SDK demo*.

---

## Table of Contents

- [Overview](#-overview)
- [GroupDocs Conversion Cloud APEX SDK](#-groupdocs-conversion-cloud-apex-sdk)
- [APIs Demonstrated](#-apis-demonstrated)
- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Resources](#-resources)
- [License](#-license)

---

## Overview

**GroupDocs.Conversion Cloud** is an enterprise REST API for high-fidelity document conversion. This demo illustrates how to consume it from **Salesforce** using **APEX** only: configuration, HTTP callouts, and request/response handling. You can use the same patterns in your own APEX classes, triggers, or async jobs to convert documents (e.g. Word to PDF, Excel to PDF) directly from your org.

- **Salesforce-native** – All logic in APEX; no external UIs or managed packages required.
- **Full API coverage** – Storage, File, Folder, and Conversion APIs as documented by GroupDocs.
- **80+ formats** – DOCX, XLSX, PPTX, PDF, HTML, images, CAD, and more.
- **Cloud-only** – No on-premise software; all processing in GroupDocs Cloud.

---

## GroupDocs Conversion Cloud APEX SDK

The integration is built on the **GroupDocs Conversion Cloud APEX SDK** pattern: APEX classes that handle authentication, HTTP requests, and the Conversion Cloud REST API. The SDK source and reusable Apex classes are available in the official APEX repository:

**[GroupDocs.Comparison Cloud – Apex (APEX SDK)](https://github.com/groupdocs-comparison-cloud/groupdocs-comparison-cloud-apex)**

Use that repository for the core APEX SDK (configuration, API clients, models). This demo repository shows how to use that SDK—or equivalent APEX callout logic—specifically for **GroupDocs.Conversion Cloud**: upload files, manage storage and folders, and run conversions from Salesforce.

**Documentation:** [GroupDocs.Conversion Cloud Docs](https://docs.groupdocs.cloud/conversion/)  
**REST API Reference:** [GroupDocs.Conversion Cloud API Reference](https://reference.groupdocs.cloud/conversion/)

---

## APIs Demonstrated

The demo shows how to call these GroupDocs.Conversion Cloud APIs from **Salesforce APEX**:

| API | Description | Documentation |
|-----|-------------|---------------|
| **Storage API** | Check storage existence, object existence, disc usage, and file versions. | [Working with Storage API](https://docs.groupdocs.cloud/conversion/working-with-storage-api/) |
| **File API** | Upload, download, delete, copy, and move files in cloud storage. | [Working with File API](https://docs.groupdocs.cloud/conversion/working-with-file-api/) |
| **Folder API** | List folder contents, create, delete, copy, and move folders. | [Working with Folder API](https://docs.groupdocs.cloud/conversion/working-with-folder-api/) |
| **Conversion API** | Convert documents to a target format (e.g. DOCX → PDF). | [Working with Conversion API](https://docs.groupdocs.cloud/conversion/conversion-api/) |

All of these are used from **APEX** via HTTP callouts to `https://api.groupdocs.cloud`. Authentication is done with **Client ID** and **Client Secret** from the [GroupDocs Cloud Dashboard](https://dashboard.groupdocs.cloud/applications); configure a Remote Site for `https://api.groupdocs.cloud` and store credentials in Named Credentials or Custom Settings.

---

## Prerequisites

- A **Salesforce** org (Developer, Sandbox, or Production) with APEX and HTTP callouts enabled.
- **GroupDocs.Conversion Cloud** credentials: get **Client ID** and **Client Secret** from [GroupDocs Cloud Dashboard](https://dashboard.groupdocs.cloud/applications). A [temporary license](https://purchase.groupdocs.cloud/cloud/trial/) is available for evaluation.
- **Remote Site Setting** in Salesforce: add `https://api.groupdocs.cloud` so APEX can call the GroupDocs API.
- (Optional) [SFDX](https://developer.salesforce.com/tools/sfdx) or your preferred tooling to deploy the project.

---

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/groupdocs-comparison-cloud/salesforce-conversion-apex-sdk-demo-application.git
   cd salesforce-conversion-apex-sdk-demo-application
   ```

2. **Deploy to your Salesforce org**  
   Deploy the APEX classes and metadata (e.g. `sf project deploy start` or your CI/CD pipeline). Ensure the Remote Site for `https://api.groupdocs.cloud` is deployed.

3. **Configure credentials**  
   Store your GroupDocs Cloud **Client ID** and **Client Secret** in Named Credentials or Custom Settings, and reference them in the APEX configuration class used by the demo.

4. **Run the demo**  
   Use the included APEX classes to upload a file, run a conversion (e.g. DOCX → PDF), and inspect the result. You can run the logic from the Developer Console (Execute Anonymous) or from your own APEX code.

5. **Extend for your use case**  
   Use the same APEX patterns to call the [Storage](https://docs.groupdocs.cloud/conversion/working-with-storage-api/), [File](https://docs.groupdocs.cloud/conversion/working-with-file-api/), [Folder](https://docs.groupdocs.cloud/conversion/working-with-folder-api/), and [Conversion](https://docs.groupdocs.cloud/conversion/conversion-api/) APIs in your flows, triggers, or scheduled jobs.

---

## Project Structure

```
force-app/main/default/
├── classes/          # APEX: configuration, HTTP handler, Conversion/Storage/File/Folder usage
├── objects/          # Custom object (optional) for storing GroupDocs credentials
├── remoteSiteSettings/
config/                # Scratch org / project config
```

The **APEX classes** contain the core logic: authentication, request building, and calls to the GroupDocs.Conversion Cloud Storage, File, Folder, and Conversion APIs. No Salesforce UI components are required to use the SDK.

---

## Resources

| Resource | Link |
|----------|------|
| **GroupDocs.Conversion Cloud** | [Product page](https://products.groupdocs.cloud/conversion/) |
| **Conversion Cloud documentation** | [Docs](https://docs.groupdocs.cloud/conversion/) |
| **Conversion REST API reference** | [API Reference](https://reference.groupdocs.cloud/conversion/) |
| **APEX SDK (source)** | [groupdocs-comparison-cloud-apex](https://github.com/groupdocs-comparison-cloud/groupdocs-comparison-cloud-apex) |
| **Storage API** | [Working with Storage API](https://docs.groupdocs.cloud/conversion/working-with-storage-api/) |
| **File API** | [Working with File API](https://docs.groupdocs.cloud/conversion/working-with-file-api/) |
| **Folder API** | [Working with Folder API](https://docs.groupdocs.cloud/conversion/working-with-folder-api/) |
| **Conversion API** | [Working with Conversion API](https://docs.groupdocs.cloud/conversion/conversion-api/) |
| **GroupDocs Cloud Dashboard** | [Applications / credentials](https://dashboard.groupdocs.cloud/applications) |
| **Free trial** | [Temporary license](https://purchase.groupdocs.cloud/cloud/trial/) |
| **Support** | [GroupDocs Cloud Forum – Conversion](https://forum.groupdocs.cloud/c/conversion/11) |

---

## License

See [LICENSE](LICENSE) in this repository.

---

## Tags

`salesforce` `apex` `apex-sdk` `salesforce-apex` `groupdocs-conversion-cloud` `document-conversion` `conversion-api` `storage-api` `file-api` `folder-api` `rest-api` `salesforce-integration` `document-converter` `pdf-conversion` `file-conversion`
