import dotenv from 'dotenv'
import {v2 as cloudinary} from 'cloudinary'
import fs from 'fs'
dotenv.config()
cloudinary.config(
    {
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY || 427217831456359,
        api_secret: process.env.CLOUDINARY_API_SECRET
    }
);

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if(!localFilePath) return null

        const response = await cloudinary.uploader.upload(localFilePath,{
            resource_type: 'image'
        })
        fs.unlinkSync(localFilePath); // temp file delete

   
        //file has been uploaded successfully
        // console.log('fill is uploaded  successfully', response.url)
        return response; 
    } catch (error) {
         console.error("❌ Cloudinary upload failed:", error);
        try {
            if (localFilePath && fs.existsSync(localFilePath)) {
                fs.unlinkSync(localFilePath);
            }
        } catch (e) {
        }
        return null;
    }
}

export {uploadOnCloudinary}