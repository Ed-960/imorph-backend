import { FileUpload } from 'graphql-upload/processRequest.mjs';

export async function fileToBuffer(file: FileUpload): Promise<Buffer> {
  const chunks: Buffer[] = [];

  for await (const chunk of file.createReadStream()) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
