public inherited sharing class FilesService {

	public ContentVersion getContentVersion(String contentVersionId) {
		final ContentVersion res = [
				SELECT
						Title,
						VersionData,
						Id,
						ContentDocumentId,
						FileType
				FROM
						ContentVersion
				WHERE
						Id = :contentVersionId
		];
		return res;
	}

	public ContentVersion getContentVersionByContentDocumentId(String contentDocumentId) {
		final ContentVersion res = [
				SELECT
						Title,
						VersionData,
						Id,
						ContentDocumentId,
						FileType
				FROM
						ContentVersion
				WHERE
						ContentDocumentId = :contentDocumentId
		];
		return res;
	}

	public static String saveFile(
			final String fileName,
			final Blob base64Data
	) {
		final ContentVersion contentVersion
				= createContentVersion(base64Data, fileName);
		contentVersion.Description = '#OutbutGD';
		insert contentVersion;

		return contentVersion.Id;
	}

	public static ContentVersion createContentVersion(
			final Blob base64,
			final String filename
	) {
		ContentVersion content = new ContentVersion();
		content.VersionData = base64;
		content.Title = filename;
		content.PathOnClient = filename;

		return content;
	}
}
