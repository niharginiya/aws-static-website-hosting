# ☁️ AWS Static Website Hosting

**Hosting a static website on Amazon S3 with public access and a bucket policy**

![AWS](https://img.shields.io/badge/AWS-S3-orange?logo=amazons3&logoColor=white)
![Region](https://img.shields.io/badge/Region-ap--south--1%20(Mumbai)-blue)
![Stack](https://img.shields.io/badge/HTML%20CSS%20JS-Static%20Site-E34F26)
![Status](https://img.shields.io/badge/Status-Completed-brightgreen)

---

## 👤 Intern Details

| Field | Details |
|---|---|
| **Intern ID** | CIS266 |
| **Full Name** | Nihar Giniya |
| **No. of Weeks** | 4 (02 December 2026 to 30 December 2026) |
| **Project Name** | AWS Static Website Hosting |
| **Project Scope** | Host a static portfolio website on Amazon S3 in the Asia Pacific (Mumbai) region, enable S3 static website hosting with an index and error page, and make the site publicly readable using a least-privilege bucket policy. |
| **Internship** | Cloud Computing Internship, CodTech IT Solutions |

**Live website:** http://nihar-static-site-2026.s3-website.ap-south-1.amazonaws.com
(The bucket may be deleted after evaluation to avoid charges. The screenshots show the working site.)

---

## 📌 Table of Contents

1. [Project Overview](#-project-overview)
2. [Objectives](#-objectives)
3. [Architecture](#-architecture)
4. [Technologies Used](#-technologies-used)
5. [Project Structure](#-project-structure)
6. [Website Features](#-website-features)
7. [Step-by-Step Implementation](#-step-by-step-implementation)
8. [Testing and Verification](#-testing-and-verification)
9. [Troubleshooting](#-troubleshooting)
10. [Security Considerations](#-security-considerations)
11. [Cleanup](#-cleanup)
12. [Key Learnings](#-key-learnings)
13. [Conclusion](#-conclusion)

---

## 📖 Project Overview

This project hosts a **static website** on **Amazon S3** without managing any server. The site has a home page (`index.html`), a stylesheet (`style.css`), a script (`script.js`) and a custom 404 page (`error.html`). Static website hosting is enabled on the bucket, and a **bucket policy** grants public read access so anyone can open the site through the S3 website endpoint.

The home page also reads the hostname, protocol and load time from the browser and displays them, which shows where the page is being served from.

## 🎯 Objectives

- Create an S3 bucket in the `ap-south-1` (Mumbai) region.
- Upload the website files to the bucket.
- Enable static website hosting with an index document and an error document.
- Allow public read access using a bucket policy.
- Verify that the website and the custom error page work in a browser.

## 🏗️ Architecture

```
   User (Browser)
        │  HTTP request
        ▼
 S3 Website Endpoint
 http://nihar-static-site-2026.s3-website.ap-south-1.amazonaws.com
        │
        ▼
 S3 Bucket: nihar-static-site-2026
   ├── index.html   (home page)
   ├── error.html   (404 page)
   ├── style.css
   └── script.js
        ▲
        │ allowed by
 Bucket Policy (public s3:GetObject only)
```

## 🛠️ Technologies Used

- **Amazon S3**: storage and static website hosting
- **S3 bucket policy (JSON)**: public read access
- **AWS Management Console**
- **HTML5, CSS3 and JavaScript**: website files

## 📂 Project Structure

```
aws-static-website-hosting/
├── README.md
├── website/
│   ├── index.html
│   ├── error.html
│   ├── style.css
│   └── script.js
├── documentation/
│   └── bucket-policy.json
└── screenshots/
    ├── 01-bucket-created.png
    ├── 02-block-public-access-off.png
    ├── 03-files-uploaded.png
    ├── 04-edit-static-website-hosting.png
    ├── 05-static-website-hosting-enabled.png
    ├── 06-bucket-policy.png
    ├── 07-live-website.png
    └── 08-error-page.png
```

## ✨ Website Features

- Single-page portfolio with About, Projects and Contact sections
- Responsive layout for phones and desktops
- Light and dark mode that follows the browser setting
- Live delivery details (host, protocol, load time) from the browser Navigation Timing API
- Contact form with client-side validation (a static site has no backend, so nothing is sent)
- Custom `error.html` page for missing URLs

Source files: [`website/`](website/)

---

## 🚀 Step-by-Step Implementation

### Step 1: Create the website files

1. Create `index.html`, `error.html`, `style.css` and `script.js`.
2. Save them in the `website` folder.

### Step 2: Create an S3 bucket

1. Sign in to the **AWS Management Console** and open **S3**.
2. Click **Create bucket**.
3. **Bucket name:** `nihar-static-site-2026` (must be globally unique).
4. **AWS Region:** Asia Pacific (Mumbai) `ap-south-1`.
5. Under **Block Public Access settings**, untick **Block all public access** and tick the acknowledgement.
6. Leave the other settings as default and click **Create bucket**.

![Bucket created](screenshots/01-bucket-created.png)
![Block public access off](screenshots/02-block-public-access-off.png)

### Step 3: Upload the website files

1. Open the bucket and click **Upload**.
2. Click **Add files** and select all four website files.
3. Click **Upload** and wait for "Upload succeeded".

![Files uploaded](screenshots/03-files-uploaded.png)

### Step 4: Enable static website hosting

1. Open the **Properties** tab and scroll to **Static website hosting**.
2. Click **Edit** and choose **Enable**.
3. Hosting type: **Host a static website**.
4. **Index document:** `index.html`. **Error document:** `error.html`.
5. Click **Save changes**.
6. Copy the **Bucket website endpoint** shown at the bottom of the section.

![Edit static website hosting](screenshots/04-edit-static-website-hosting.png)
![Static website hosting enabled](screenshots/05-static-website-hosting-enabled.png)

### Step 5: Add the bucket policy

1. Open the **Permissions** tab, go to **Bucket policy** and click **Edit**.
2. Paste the policy from [`documentation/bucket-policy.json`](documentation/bucket-policy.json).
3. Click **Save changes**.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::nihar-static-site-2026/*"
    }
  ]
}
```

![Bucket policy](screenshots/06-bucket-policy.png)

### Step 6: Test the website

1. Open the **Bucket website endpoint** URL in a browser.
2. The home page loads and shows the host, protocol and load time.
3. Open a page that does not exist, for example `/abc.html`, to see the custom error page.

![Live website](screenshots/07-live-website.png)
![Custom error page](screenshots/08-error-page.png)

---

## ✅ Testing and Verification

| Test | Expected result | Status |
|---|---|---|
| Open the website endpoint | Home page (`index.html`) loads with CSS and JS | ✅ Passed |
| Public access through the bucket policy | Anyone can read the objects | ✅ Passed |
| Open a missing page, e.g. `/abc.html` | Custom `error.html` page shows | ✅ Passed |
| Check the live delivery details | Host, protocol and load time are filled in | ✅ Passed |

## 🧰 Troubleshooting

| Problem | Cause | Fix |
|---|---|---|
| `403 Forbidden` | Public access blocked or policy missing | Turn off Block Public Access and add the bucket policy |
| `404 Not Found` | Wrong file name or index document | Name the file `index.html` and set it as the index document |
| Page loads without styling | `style.css` not uploaded or in a subfolder | Upload all files to the bucket root |
| Policy will not save | Block Public Access is still on | Disable it first, then save the policy |
| Bucket name error | Name already taken or has capital letters | Use a unique, lowercase name |

## 🔒 Security Considerations

- The bucket policy allows **only `s3:GetObject`**: visitors can read files but cannot list, upload or delete them.
- Public access is meant only for static, non-sensitive website content. No private data is stored in this bucket.
- The S3 website endpoint supports only HTTP. For production, use **CloudFront** with HTTPS and keep the bucket private.
- No access keys or passwords are stored in this repository, and the AWS account ID is hidden in the screenshots.

## 🧹 Cleanup

To avoid unwanted charges after the project:

1. Open the bucket, select all objects and click **Delete**.
2. Go back to **Buckets**, select the bucket and click **Delete**.

## 📚 Key Learnings

- How S3 buckets and objects work.
- How to host a static website without a web server.
- How Block Public Access and bucket policies control permissions.
- Why a policy should grant only the access that is needed (`GetObject` only).
- The limits of S3 website hosting: HTTP only and no server-side code, which CloudFront and Lambda can address.

## 🏁 Conclusion

The static website was hosted on Amazon S3 and is reachable through the S3 website endpoint, with a working custom error page. The project gave practical, hands-on experience with S3, static hosting and access control on AWS.

---

**Made by Nihar Giniya** | Intern ID: CIS266 | CodTech IT Solutions
