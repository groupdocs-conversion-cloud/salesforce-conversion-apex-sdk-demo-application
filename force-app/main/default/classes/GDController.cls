public without sharing class GDController {
	final static FilesService fs = new FilesService();
	final static GdService gd = new GdService();

	@AuraEnabled
	public static String getContentDocumentId(final String contentVersionId) {
		return fs.getContentVersion(contentVersionId)?.ContentDocumentId;
	}

	@AuraEnabled
	public static ContentVersion getContentVersion(final String contentVersionId) {
		return fs.getContentVersion(contentVersionId);
	}

	@AuraEnabled(Cacheable=true)
	public static List<PickListValue> getFileOptions() {
		List<PickListValue> toReturn = new List<PickListValue>();

		List<ContentVersion> contentVersionList = [
				SELECT
						Title,
						VersionData,
						Id,
						ContentDocumentId,
						FileType
				FROM
						ContentVersion
				WHERE
						FileType IN ('PDF', 'WORD')
						AND
						Description != '#OutbutGD'
		];


		for (ContentVersion c : contentVersionList) {
			toReturn.add(new PickListValue(
					c.ContentDocumentId,
					c.Title + ' (' + c.FileType + ')'
			));
		}

		return toReturn;
	}

	@AuraEnabled
	public static Map<String, Object> sendDocument(final String contentDocumentId) {
		final ContentVersion contentVersion = fs.getContentVersionByContentDocumentId(contentDocumentId);
		FilesUploadResult uploadResult = gd.addFile(contentVersion.Id);

		return new Map<String, Object>{
				'apiResponse' => JSON.serialize(uploadResult),
				'contentVersionId' => contentVersion.Id,
				'contentDocumentId' => contentVersion.ContentDocumentId
		};
	}

	@AuraEnabled
	public static String getFileListFromFolder() {
		final FilesList filesList = gd.getFileListFromFolder('/salesforceFiles');
		return JSON.serializePretty(filesList);
	}

	@AuraEnabled
	public static Map<String, Object> getPreview(final Id contentDocumentId) {
		final ContentVersion contentVersion = fs.getContentVersionByContentDocumentId(contentDocumentId);
		String fileType = contentVersion.FileType;

		if (fileType == 'WORD') {
			fileType = 'doc';
		}

		final List<Link> links = gd.previewFile(contentVersion.Title + '.' + fileType);

		return new Map<String, Object>{
				'links' => JSON.serialize(links),
				'contentVersionId' => contentVersion.Id,
				'contentDocumentId' => contentVersion.ContentDocumentId
		};
	}

	@AuraEnabled
	public static Map<String, Object> getPreviewByRel(final String rel) {
		final List<Link> links = gd.previewFileByRel(rel);

		return new Map<String, Object>{
				'links' => JSON.serialize(links)
		};
	}

	@AuraEnabled
	public static String getPreviewImage(final String rel) {
		final Blob b = gd.getBlob(rel);
		return EncodingUtil.base64Encode(b);
	}

	@AuraEnabled
	public static Map<String, Object> compare(
			final String contentDocumentIdSource,
			final String contentDocumentIdTarget
	) {

		final Set<String> idSet = new Set<String>{
				contentDocumentIdSource,
				contentDocumentIdTarget
		};

		List<ContentVersion> contentVersionList = [
				SELECT
						Id,
						Title,
						VersionData,
						FileType
				FROM
						ContentVersion
				WHERE
						ContentDocumentId IN :idSet
		];


		if (contentVersionList.size() < 2) {
			throw new AuraHandledException('At least two files are required for comparison.');
		}

		String fileType = contentVersionList.get(0).FileType;

		if (fileType == 'WORD') {
			fileType = 'doc';
		}

		Link toReturn = gd.getComparePreviewLink(
				String.format('{0}.{1}', new Object[]{
						contentVersionList.get(0).Title, fileType
				}),
				String.format('{0}.{1}', new Object[]{
						contentVersionList.get(1).Title, fileType
				})
		);


		return new Map<String, Object>{
				'link' => JSON.serializePretty(toReturn),
				'contentDocumentIdSource' => contentDocumentIdSource,
				'contentDocumentIdTarget' => contentDocumentIdTarget
		};
	}

	@AuraEnabled
	public static Map<String, Object> getDownloadFileByRel(final String rel) {
		final Blob b
				= new GdService().getBlob(rel);

		return new Map<String, Object>{
				'blob' => EncodingUtil.base64Encode(b),
				'rel' => rel,
				'fileName' => rel.substringAfter('output/')
		};
	}

	@AuraEnabled
	public static Map<String, String> saveFileByRel(final String rel) {
		final Blob b
				= new GdService().getBlob(rel);

		final String contentVersionId
				= FilesService.saveFile(rel.substringAfter('output/'), b);

		return new Map<String, String>{
				'contentVersionId' => contentVersionId,
				'rel' => rel,
				'fileName' => rel.substringAfter('output/')
		};
	}


	public class PickListValue {
		@AuraEnabled public String value;
		@AuraEnabled public String label;

		public PickListValue(String value, String label) {
			this.value = value;
			this.label = label;
		}
	}
}
