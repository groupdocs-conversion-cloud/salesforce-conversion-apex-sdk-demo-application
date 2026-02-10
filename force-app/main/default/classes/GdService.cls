public with sharing class GdService {
	private final static Configuration CONFIGURATION {
		get {
			GroupDocsCredentials__c credentials = GroupDocsCredentials__c.getInstance();
			return new Configuration(
					credentials.Client_Id__c,
					credentials.Client_Secret__c
			);
		}
	}

	public static final CompareApi COMPARE_API = new CompareApi(CONFIGURATION);
	public static final FileApi FILE_API = new FileApi(CONFIGURATION);
	public static final PreviewApi PREVIEW_API = new PreviewApi(CONFIGURATION);
	public static final FolderApi FOLDER_API = new FolderApi(CONFIGURATION);

	public FilesList getFileListFromFolder(final String folderPath) {
		GetFilesListRequest request = new GetFilesListRequest(folderPath, 'Demo');
		return FOLDER_API.getFilesList(request);
	}

	public FilesUploadResult addFile(final String fileName) {
		ContentVersion cv = [
				SELECT
						Id,
						Title,
						VersionData,
						FileType
				FROM
						ContentVersion
				WHERE
						Title = :fileName
				LIMIT 1
		];
		UploadFileRequest request = getRequest(cv);

		return FILE_API.uploadFile(request);
	}

	public Blob getBlob(final String filePath) {
		DownloadFileRequest request = new DownloadFileRequest();
		request.path = filePath;
		request.storageName = 'Demo';

		return FILE_API.downloadFile(request);
	}

	public FilesUploadResult addFile(final Id contentVersionId) {
		ContentVersion cv = [
				SELECT
						Id,
						Title,
						VersionData,
						FileType
				FROM
						ContentVersion
				WHERE
						Id = :contentVersionId
				LIMIT 1
		];
		UploadFileRequest request = getRequest(cv);

		return FILE_API.uploadFile(request);
	}

	public List<Link> previewFile(final String fileName) {
		PreviewOptions options = new PreviewOptions();
		options.FileInfo = new FileInfo();
		options.FileInfo.FilePath = String.format('salesforceFiles/{0}', new Object[]{
				fileName
		});
		options.Format = PreviewOptions.FormatEnum.Png;

		PreviewRequest request = new PreviewRequest(options);

		return PREVIEW_API.preview(request);
	}	
	
	public List<Link> previewFileByRel(final String rel) {
		PreviewOptions options = new PreviewOptions();
		options.FileInfo = new FileInfo();
		options.FileInfo.FilePath = rel;
		options.Format = PreviewOptions.FormatEnum.Png;

		PreviewRequest request = new PreviewRequest(options);

		return PREVIEW_API.preview(request);
	}


	public Link getComparePreviewLink(
			final String sourceFileName,
			final String targetFileName
	) {

		String sourceFileType = sourceFileName.substringAfterLast('.');
		String targetFileType = targetFileName.substringAfterLast('.');

		if (sourceFileType != targetFileType) {
			throw new IllegalArgumentException('Source and target files must be of the same type Source: ' + sourceFileType + ', Target: ' + targetFileType);
		}

		ComparisonOptions options = new ComparisonOptions();
		options.SourceFile = new FileInfo();
		options.SourceFile.FilePath = 'salesforceFiles/' + sourceFileName;

		options.TargetFiles = new List<FileInfo>();
		FileInfo targetFile1 = new FileInfo();
		targetFile1.FilePath = 'salesforceFiles/' + targetFileName;
		options.TargetFiles.add(targetFile1);

		options.OutputPath = String.format('output/{0}vs{1}.{2}', new Object[]{
				sourceFileName.substringBefore('.'),
				targetFileName.substringBefore('.'),
				sourceFileType
		});


		ComparisonsRequest request = new ComparisonsRequest(options);
		Link response = GdService.COMPARE_API.comparisons(request);

		return response;
	}

	private UploadFileRequest getRequest(ContentVersion cv) {
		String fileType = cv.FileType;

		if (cv.FileType == 'WORD') {
			fileType = 'doc';
		}

		UploadFileRequest request = new UploadFileRequest(
				String.format('salesforceFiles/{0}.{1}', new Object[]{
						cv.Title, fileType
				}),
				cv.VersionData,
				null
		);

		return request;
	}

}