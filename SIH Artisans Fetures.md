# **Features Sorted by User Type**

This file reorganizes the existing project features into three user roles:

1. **Admin**
2. **Artisan**
3. **Buyer**

Some features are shared between roles, but they are placed under the role that mainly uses or manages them.





# **1. ADMIN FEATURES**

## 1\. Admin Dashboard \& Analytics

Admin can monitor the complete platform.

**Dashboard can show:**

* Total artisans
* Total buyers
* Total products
* Total orders / enquiries
* Total RFQs
* Most viewed products
* Best-selling products
* Estimated platform activity
* Demand trends
* Market trends

\---

## 2\. User / Artisan Management

Admin can manage artisan and buyer accounts.

**Admin can view/manage:**

* Name
* Location
* Craft
* Years of Experience
* Skills
* Languages
* Production Capacity
* Certification
* Account status

\---

## 3\. Product Inventory / Listing Management

Admin can monitor products uploaded by artisans.

**Admin can:**

* View product listings
* Review product information
* Manage categories
* Check inventory availability
* Remove or flag invalid listings
* Monitor product status

\---

## 4\. Market Trend Analysis

**Inputs:**

Historical prices

* Current market prices
* Material cost
* Demand
* Seasonality

**Flow:**

Product  
↓  
Image + Description  
↓  
Feature Extraction  
↓  
Market Data  
↓  
Pricing Model  
↓  
Suggested Price

Admin can use this to monitor overall market behaviour and category trends.

\---

## 5\. AI Demand Prediction

**Inputs:**

Views  
Likes  
Enquiries  
Orders  
Season  
Location  
Price  
↓  
Demand Prediction  
↓  
**"High demand expected"**

Example recommendation:

> "Increase production of this product before the festive season."

Admin can monitor demand across products, categories, and locations.

\---

## 6\. Buyer–Artisan Matching Monitoring

**Flow:**

Buyer Requirement  
↓  
Matching Engine  
↓  
Artisan Products  
↓  
Match Score  
↓  
Contact / Order

Admin can monitor whether buyer requirements are being matched properly with suitable artisans.

\---

## 7\. Custom Order Management

Admin can monitor custom orders placed by buyers.

**Custom Order Flow:**

Upload image  
→ Specify changes  
→ Budget  
→ Quantity  
→ Deadline  
→ Artisan receives request  
→ Artisan accepts / rejects / quotes price

\---

## 8\. Bulk Order / RFQ Management

Admin can monitor bulk buyer requirements and quotations.

**Example RFQ:**

* Item: Handmade jute bags
* Quantity: 500
* Budget: ₹300/unit
* Delivery: Pune
* Required by: 20 October

Admin can monitor:

* Open RFQs
* Artisan quotations
* Buyer responses
* Order status

\---

## 9\. Translation / Language Management

Admin can support the multilingual system used by artisans and buyers.

This can include:

* Supported languages
* Translation monitoring
* Language configuration
* Voice-to-text language support

\---

## 10.Scam Detection

AI Listing Moderation



Automatically detect:



* Duplicate products
* Incorrect category
* Suspicious pricing
* Inappropriate images/text
* Fake or copied listings
* Missing information



Flag unusual behaviour:



* Product priced 420% above category average.
* Same image detected across 8 accounts.
* Unusually high cancellation rate.
* Buyer placing suspicious bulk orders.
* You don't need an advanced ML fraud model initially; rule-based detection + anomaly scoring is enough for MVP.



Admin only reviews flagged cases.



11.Complaint Box
---

Admin sees:



* Buyer complaint
* Artisan response
* Order evidence
* Payment status
* Suggested resolution



AI can summarize disputes so admins don't read long conversation





# **2. ARTISAN FEATURES**

## 1\. AI Image Enhancer \& Studio

**Flow:**

Artisan opens app  
↓  
Takes product photo  
↓  
Photo may have messy background / poor lighting  
↓  
AI processes image  
↓  
Clean professional product image

**Purpose:** Helps artisans create professional-looking product photos without photography skills.

\---

## 2\. Multilingual Voice-to-Catalog

**Flow:**

STEP 1  
User selects language  
↓  
STEP 2  
User presses microphone  
↓  
STEP 3  
User describes product  
↓  
STEP 4  
Speech converted into text  
↓  
STEP 5  
AI understands product information  
↓  
STEP 6  
AI extracts important details  
↓  
STEP 7  
Generate product title  
↓  
STEP 8  
Generate professional description  
↓  
STEP 9  
Translate if necessary  
↓  
STEP 10  
Generate tags/category

**Purpose:** Allows artisans with low digital literacy to create product listings using voice.

\---

## 3\. Dynamic Pricing Assistant

**Inputs:**

Raw Material Cost

* Labour Cost
* Time Taken
* Product Category
* Quantity

**Flow:**

User enters costs  
↓  
AI identifies product category  
↓  
System checks available market price data  
↓  
Calculate base cost  
↓  
Apply profit margin  
↓  
Compare with market range  
↓  
Generate suggested price

\---

## 4\. Translation

Artisans can translate:

* Product titles
* Product descriptions
* Buyer messages
* Custom order requirements
* RFQ requirements

This helps artisans communicate with buyers who use different languages.

\---

## 5\. User Inventory / Listing

Artisans can:

* Add products
* Edit products
* Delete products
* Update quantity
* Update price
* Mark products as available/unavailable
* View their complete product catalog

\---

## 6\. Market Trend Analysis

**Inputs:**

Historical prices

* Current market prices
* Material cost
* Demand
* Seasonality

**Flow:**

Product  
↓  
Image + Description  
↓  
Feature Extraction  
↓  
Market Data  
↓  
Pricing Model  
↓  
Suggested Price

**Purpose:** Helps artisans understand the market before deciding product price and production quantity.

\---

## 7\. Buyer–Artisan Matching

**Example Artisan:**

* Product: Handmade bamboo basket
* Price: ₹800
* Location: Maharashtra
* Availability: 20 pieces

**Example Buyer:**

* Requirement: 50 eco-friendly baskets
* Budget: ₹40,000

**Flow:**

Buyer Requirement  
↓  
Matching Engine  
↓  
Artisan Products  
↓  
Match Score  
↓  
Contact / Order

Artisans receive suitable buyer requirements based on their products and production capacity.

\---

## 8\. Artisan Dashboard

**Dashboard Example:**

* My Products: 24
* Total Views: 1,250
* Interested Buyers: 38
* Orders: 12
* Estimated Revenue: ₹32,500

**Insights:**

* Best-selling product
* Most viewed product
* Price recommendation
* Demand trend

\---

## 9\. AI Demand Prediction

**Inputs:**

Views  
Likes  
Enquiries  
Orders  
Season  
Location  
Price  
↓  
Demand Prediction  
↓  
**"High demand expected"**

System recommendation example:

> "Increase production of this product before the festive season."

\---

## 10\. Automatic SEO Catalog Generation

AI can generate:

Product Title  
↓  
Short Description  
↓  
Detailed Description  
↓  
Material  
↓  
Craft Technique  
↓  
Dimensions  
↓  
Colour  
↓  
Keywords  
↓  
Category  
↓  
Search Tags  
↓  
Suggested Price

**Purpose:** Makes artisan products easier to discover online.

\---

## 11\. Artisan Profile / Craft Identity

### ARTISAN PROFILE

Profile can contain:

* Name
* Location
* Craft
* Years of Experience
* Skills
* Products
* Languages
* Production Capacity
* Certification

This creates a digital identity for each artisan.

\---

## 12\. Custom Order Requests

Buyers can send custom requirements to artisans.

**Flow:**

Buyer uploads reference image  
→ Specifies changes  
→ Budget  
→ Quantity  
→ Deadline  
→ Artisan receives requirement  
→ Artisan accepts / rejects / sends quotation

\---

## 13\. Bulk Order / RFQ Response

Artisans can receive bulk requirements.

**Example:**

* Item: Handmade jute bags
* Quantity: 500
* Budget: ₹300/unit
* Delivery: Pune
* Required by: 20 October

Artisan can:

* Accept RFQ
* Reject RFQ
* Send quotation
* Mention production capacity
* Mention delivery time











# **3. BUYER FEATURES**

## 1\. Product Discovery / Catalog Browsing

Buyers can explore artisan products using:

* Product title
* Category
* Material
* Craft technique
* Colour
* Keywords
* Search tags
* Location
* Suggested price

These fields are generated through the artisan catalog and SEO system.

\---

## 2\. Translation

Buyers can translate:

* Product descriptions
* Artisan profiles
* Messages
* Quotations
* Custom order communication

This reduces language barriers between buyers and artisans.

\---

## 3\. Buyer–Artisan Matching



**Example Buyer Requirement:**

Looking for 50 eco-friendly baskets  
Budget: ₹40,000



**Flow:**

Buyer Requirement  
↓  
Matching Engine  
↓  
Artisan Products  
↓  
Match Score  
↓  
Contact / Order

Buyer receives artisans whose products, prices, location, or capacity best match the requirement.

\---

## 4\. Reverse Image Search for Handicrafts

**Flow:**

Reference Image  
↓  
AI understands design / material / style  
↓  
Finds similar artisan products  
↓  
Shows matching artisans

**Purpose:** Buyer can upload an image instead of manually searching for a product.

\---

## 5\. Custom Order — “Make Something Like This”

Instead of buying only existing inventory:

Upload image  
→ Specify changes  
→ Budget  
→ Quantity  
→ Deadline

Artisans receive the requirement and can accept it or quote a price.

\---

## 6\. Bulk Order / RFQ System

Buyer can use a **Request for Quotation** button.

**Example RFQ:**

* Item: Handmade jute bags
* Quantity: 500
* Budget: ₹300/unit
* Delivery: Pune
* Required by: 20 October

The request can be sent to suitable artisans who can then submit quotations.

\---

## 7\. Artisan Profile / Craft Identity View

Buyer can view artisan information such as:

* Name
* Location
* Craft
* Years of Experience
* Skills
* Products
* Languages
* Production Capacity
* Certification

This helps buyers evaluate the artisan before placing an order.

\---

## 8\. Contact / Order / Enquiry

After finding a suitable artisan, buyer can proceed with:

Match  
↓  
View Artisan  
↓  
View Product  
↓  
Contact / Enquiry  
↓  
Quotation  
↓  
Order

\---

# ROLE-WISE FEATURE SUMMARY

|Feature|Admin|Artisan|Buyer|
|-|:-:|:-:|:-:|
|AI Image Enhancer \& Studio|Monitor|✅|—|
|Multilingual Voice-to-Catalog|Monitor|✅|—|
|Dynamic Pricing Assistant|Monitor|✅|—|
|Translation|Manage|✅|✅|
|Inventory / Listing|Manage|✅|View|
|Market Trend Analysis|✅|✅|—|
|Buyer–Artisan Matching|Monitor|✅|✅|
|Artisan Dashboard|Monitor|✅|—|
|AI Demand Prediction|✅|✅|—|
|Automatic SEO Catalog Generation|Monitor|✅|View|
|Artisan Profile / Craft Identity|Manage|✅|✅|
|Reverse Image Search|—|—|✅|
|Custom Order|Monitor|Receive / Quote|✅|
|Bulk Order / RFQ|Monitor|Receive / Quote|✅|

\---

# COMPLETE SYSTEM ARCHITECTURE

|                  ARTISAN<br />                     │<br />          ┌──────────┴──────────┐<br />          ↓                     ↓<br />     VOICE INPUT            PRODUCT IMAGE<br />          │                     │<br />          ↓                     ↓<br />   LANGUAGE / STT          VISION MODEL<br />          │                     │<br />          ↓                     ↓<br />     NLP / LLM             IMAGE FEATURES<br />          │                     │<br />          └──────────┬──────────┘<br />                     ↓<br />             PRODUCT FEATURE<br />                FUSION<br />                     │<br />          ┌──────────┼──────────┐<br />          ↓          ↓          ↓<br />       CATALOG     PRICING    CRAFT STORY<br />          │          │          │<br />          ↓          ↓          ↓<br />      TITLE       PRICE       STORY<br />   DESCRIPTION    RANGE      CONTENT<br />   TAGS/CATEGORY<br />          │<br />          └──────────┬──────────┘<br />                     ↓<br />              MARKET LINKAGE<br />                     │<br />          ┌──────────┼──────────┐<br />          ↓          ↓          ↓<br />       BUYER      MARKET      DEMAND<br />       MATCHING   MATCHING   PREDICTION<br />          │          │          │<br />          └──────────┼──────────┘<br />                     ↓<br />             ARTISAN DASHBOARD<br />                     │<br />                     ↓<br />             BUYER / MARKET<br />                     │<br />                     ↓<br />               ORDER / ENQUIRY|
|-|



## Simple Role Flow



**Artisan:**  
Create Profile → Add Product → Enhance Image → Voice Catalog → Pricing → Publish → Receive Buyer Match / RFQ → Order

**Buyer:**  
Search / Upload Image → Find Product / Artisan → Match → Custom Order / RFQ → Contact → Order

**Admin:**  
Manage Users → Monitor Listings → Monitor Matching → Track Orders / RFQs → Analyze Market \& Demand

