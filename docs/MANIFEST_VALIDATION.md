# Office Add-in Manifest Validation Guide

This guide provides comprehensive instructions for validating the MailAider AI Outlook add-in manifest file to ensure it's correct and complete.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Validation Methods](#validation-methods)
3. [Step-by-Step Validation](#step-by-step-validation)
4. [Common Issues and Solutions](#common-issues-and-solutions)
5. [Production Validation](#production-validation)
6. [Troubleshooting](#troubleshooting)

## 🔧 Prerequisites

Before validating your manifest, ensure you have:

- **Node.js** (version 16 or higher)
- **npm** or **pnpm** package manager
- **Office Add-in Manifest Tool** (will be installed during validation)
- **Access to the project directory** containing `manifest.xml`

## 🛠️ Validation Methods

### Method 1: Using office-addin-manifest (Recommended)

This is the most reliable method for validating Office add-in manifests.

#### Installation

```bash
# Install the validator globally
npm install -g office-addin-manifest

# Alternative: Install locally in your project
npm install --save-dev office-addin-manifest
```

#### Basic Validation

```bash
# Navigate to your project directory
cd apps/web

# Validate the manifest file
office-addin-manifest validate manifest.xml
```

#### Production-Level Validation

```bash
# For production-level validation (stricter rules)
office-addin-manifest validate manifest.xml -p

# Alternative using npx
npx office-addin-manifest validate manifest.xml -p
```

### Method 2: Using npm Scripts (If using Microsoft 365 Agents Toolkit)

If your project was created with Microsoft 365 Agents Toolkit or Yeoman generator:

```bash
# Basic validation
npm run validate

# Production-level validation
npm run validate -- -p
```

### Method 3: Using npx (Force Latest Version)

If you encounter issues with the global installation:

```bash
# Force use of the latest version
npx office-addin-manifest validate manifest.xml

# Production validation with latest version
npx office-addin-manifest validate manifest.xml -p
```

## 📝 Step-by-Step Validation

### Step 1: Prepare Your Environment

```bash
# 1. Navigate to your project directory
cd "C:\Users\KhaledAyub\Videos\Neuer Ordner\apps\web"

# 2. Verify the manifest file exists
dir manifest.xml

# 3. Install the validator (if not already installed)
npm install -g office-addin-manifest
```

### Step 2: Run Basic Validation

```bash
# Run basic validation
office-addin-manifest validate manifest.xml
```

**Expected Output (Success):**
```
Validation completed successfully.
No errors found in the manifest file.
```

**Expected Output (Errors):**
```
Validation failed with the following errors:
- Error: [Description of the error]
- Warning: [Description of the warning]
```

### Step 3: Run Production Validation

```bash
# Run production-level validation
office-addin-manifest validate manifest.xml -p
```

**Note:** Production validation is stricter and may flag issues that are acceptable during development.

### Step 4: Validate Specific Elements

You can also validate specific parts of your manifest:

```bash
# Validate only the basic settings
office-addin-manifest validate manifest.xml --basic

# Validate only the version overrides
office-addin-manifest validate manifest.xml --overrides
```

## ⚠️ Common Issues and Solutions

### Issue 1: "Your add-in manifest is not valid"

**Symptoms:**
- Error message when sideloading the add-in
- Validation fails with multiple errors

**Solutions:**
1. **Check XML Syntax:**
   ```bash
   # Validate XML syntax
   xmllint --noout manifest.xml
   ```

2. **Verify Required Elements:**
   - Ensure `<Id>` is a valid GUID
   - Check that `<Version>` follows semantic versioning
   - Verify `<DisplayName>` and `<Description>` are present

3. **Check URLs:**
   - Ensure all URLs are accessible
   - Verify HTTPS is used for production
   - Check that localhost URLs are correct for development

### Issue 2: "Namespace declaration error"

**Symptoms:**
- XML namespace errors
- Invalid element references

**Solutions:**
1. **Check Namespace Declarations:**
   ```xml
   <!-- Ensure these are at the top of your manifest -->
   xmlns="http://schemas.microsoft.com/office/appforoffice/1.1"
   xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
   xmlns:bt="http://schemas.microsoft.com/office/officeappbasictypes/1.0"
   xmlns:ov="http://schemas.microsoft.com/office/taskpaneappversionoverrides"
   ```

2. **Verify Element References:**
   - Use `bt:` prefix for basic types
   - Use `ov:` prefix for version overrides
   - Ensure all referenced elements exist

### Issue 3: "Icon files not found"

**Symptoms:**
- Validation errors about missing icon files
- Add-in doesn't display icons properly

**Solutions:**
1. **Create Icon Files:**
   ```bash
   # Create the assets directory
   mkdir -p public/assets
   
   # Add your icon files (16x16, 32x32, 64x64, 80x80 pixels)
   # icon-16.png, icon-32.png, icon-64.png, icon-80.png
   ```

2. **Verify Icon URLs:**
   - Ensure icon URLs match your actual file structure
   - Check that icons are accessible via HTTPS

### Issue 4: "SourceLocation not accessible"

**Symptoms:**
- Validation errors about SourceLocation URLs
- Add-in doesn't load properly

**Solutions:**
1. **Check Development URLs:**
   ```xml
   <!-- For development -->
   <SourceLocation DefaultValue="https://localhost:3000/outlook/read.html" />
   ```

2. **Verify Production URLs:**
   ```xml
   <!-- For production -->
   <SourceLocation DefaultValue="https://mailaider-ai.com/outlook/read.html" />
   ```

3. **Test URL Accessibility:**
   ```bash
   # Test if your URLs are accessible
   curl -I https://localhost:3000/outlook/read.html
   ```

## 🚀 Production Validation

### Pre-Production Checklist

Before deploying to production, ensure:

1. **All URLs use HTTPS:**
   ```xml
   <!-- ✅ Correct -->
   <SourceLocation DefaultValue="https://mailaider-ai.com/outlook/read.html" />
   
   <!-- ❌ Incorrect -->
   <SourceLocation DefaultValue="http://mailaider-ai.com/outlook/read.html" />
   ```

2. **Valid App Domains:**
   ```xml
   <AppDomains>
     <AppDomain>mailaider-ai.com</AppDomain>
   </AppDomains>
   ```

3. **Production Icons:**
   - All icon files are accessible
   - Icons meet size requirements (16x16, 32x32, 64x64, 80x80)

4. **Valid Permissions:**
   ```xml
   <Permissions>ReadWriteMailbox</Permissions>
   ```

### Production Validation Command

```bash
# Run production-level validation
office-addin-manifest validate manifest.xml -p

# Expected output for production-ready manifest:
# Validation completed successfully.
# No errors found in the manifest file.
```

## 🔍 Troubleshooting

### Validation Tool Not Found

```bash
# If office-addin-manifest command not found
npm install -g office-addin-manifest

# Or use npx
npx office-addin-manifest validate manifest.xml
```

### Permission Errors

```bash
# If you get permission errors on Windows
# Run PowerShell as Administrator and try:
npm install -g office-addin-manifest
```

### Network Issues

```bash
# If you have network issues, try:
npm config set registry https://registry.npmjs.org/
npm install -g office-addin-manifest
```

### Manifest File Not Found

```bash
# Ensure you're in the correct directory
cd apps/web
dir manifest.xml

# If file doesn't exist, check the path
# The manifest should be in the same directory as your web app
```

## 📊 Validation Output Examples

### Successful Validation

```bash
$ office-addin-manifest validate manifest.xml
Validation completed successfully.
No errors found in the manifest file.
```

### Validation with Warnings

```bash
$ office-addin-manifest validate manifest.xml
Validation completed with warnings:
- Warning: Icon file not accessible: https://localhost:3000/assets/icon-16.png
- Warning: SourceLocation uses localhost (acceptable for development)
```

### Validation with Errors

```bash
$ office-addin-manifest validate manifest.xml
Validation failed with the following errors:
- Error: Invalid GUID format in <Id> element
- Error: Missing required element <DisplayName>
- Error: Invalid URL in <SourceLocation>
```

## 🎯 Best Practices

1. **Always validate before sideloading**
2. **Use production validation for final testing**
3. **Keep a backup of your working manifest**
4. **Test with different Office versions**
5. **Validate after any manifest changes**

## 📞 Support

If you encounter issues with manifest validation:

1. **Check the official documentation:** [Office Add-in Manifest Validation](https://docs.microsoft.com/en-us/office/dev/add-ins/testing/troubleshoot-manifest)
2. **Use runtime logging:** [Debug with Runtime Logging](https://docs.microsoft.com/en-us/office/dev/add-ins/testing/debug-add-ins-using-f12-developer-tools-on-windows-10)
3. **Check Office Add-ins community:** [Office Add-ins Community](https://techcommunity.microsoft.com/t5/office-add-ins/bd-p/Office_Add_Ins)

## 🔗 Related Documentation

- [Office Add-in Manifest Schema](https://docs.microsoft.com/en-us/office/dev/add-ins/reference/manifest/)
- [Office Add-in Development](https://docs.microsoft.com/en-us/office/dev/add-ins/)
- [Outlook Add-in Development](https://docs.microsoft.com/en-us/office/dev/add-ins/outlook/) 