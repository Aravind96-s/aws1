import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const REGION = "us-east-1";           // your region
const BUCKET = "aravindrtc52032s31";    // your bucket name

const s3 = new S3Client({
  region: REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  }
});

app.get("/get-url", async (req, res) => {
  try {
    const fileName = req.query.fileName; 
    const command = new PutObjectCommand({
      Bucket: BUCKET,
      Key: fileName,
    });
    const url = await getSignedUrl(s3, command, { expiresIn: 60 });
    res.json({ url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create URL" });
  }
});



app.listen(3000, () => console.log("Server running on http://localhost:3000"));
