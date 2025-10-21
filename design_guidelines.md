# Design Guidelines: Travel Claim Submission Form

## Design Approach
**Selected Approach:** Design System (Material Design 3)
**Rationale:** This is a utility-focused, form-heavy enterprise application requiring clarity, professionalism, and trust. Material Design 3 provides excellent form patterns, validation states, and professional aesthetics suitable for handling sensitive employee and financial data.

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 220 85% 50% (Professional blue for trust and corporate identity)
- Primary Container: 220 85% 95% (Subtle backgrounds)
- Surface: 0 0% 100% (White backgrounds)
- Surface Variant: 220 10% 96% (Input backgrounds)
- On Surface: 220 15% 20% (Text)
- Error: 0 70% 50% (Validation errors)
- Success: 145 65% 45% (Success messages)
- Border: 220 15% 85% (Input borders, dividers)

**Dark Mode:**
- Primary: 220 85% 65%
- Primary Container: 220 85% 20%
- Surface: 220 15% 10%
- Surface Variant: 220 15% 15%
- On Surface: 220 5% 95%
- Error: 0 65% 60%
- Success: 145 60% 55%
- Border: 220 15% 25%

### B. Typography
**Font Family:** Inter (Google Fonts) for clean, readable forms
- Headings (H1): 2rem (32px), font-weight: 600
- Section Titles (H2): 1.5rem (24px), font-weight: 600
- Labels: 0.875rem (14px), font-weight: 500, uppercase tracking
- Input Text: 1rem (16px), font-weight: 400
- Helper Text: 0.875rem (14px), font-weight: 400
- Error Messages: 0.875rem (14px), font-weight: 500

### C. Layout System
**Spacing Units:** Consistent use of Tailwind units 2, 4, 6, 8, 12, 16
- Form padding: p-8 (desktop), p-4 (mobile)
- Section spacing: space-y-8
- Input field spacing: space-y-6
- Label to input gap: gap-2
- Form max-width: max-w-3xl (centered container)

### D. Component Library

**Form Container:**
- Centered card with subtle shadow (shadow-lg in light mode, border in dark mode)
- Rounded corners: rounded-xl
- Background: Surface color
- Max width: 768px for optimal form readability

**Input Fields:**
- Style: Outlined with floating labels
- Height: h-12 for all text inputs
- Border: 1.5px solid, Border color (focus: Primary color)
- Border radius: rounded-lg
- Padding: px-4 py-3
- Focus ring: ring-2 ring-primary/20
- Disabled state: opacity-50, cursor-not-allowed

**Section Organization:**
Three distinct sections with dividers:
1. Personal Information (Name, Employee ID, Department, Email)
2. Travel Details (Purpose, Dates, Locations, Amount)
3. Banking Information (Account Number, IFSC, Bank Name)

**Date Pickers:**
- Native HTML5 date inputs styled consistently
- Calendar icon on the right side
- Min/max date validation

**Submit Button:**
- Full width on mobile, auto width on desktop
- Height: h-12
- Primary color background
- Font weight: 600
- Loading spinner on left side during submission
- Disabled state during form processing

**Success/Error Messages:**
- Alert component with icon (checkmark/exclamation)
- Success: Success color background with white text
- Error: Error color background with white text
- Positioned at top of form with smooth slide-in animation
- Auto-dismiss after 5 seconds for success, manual dismiss for errors

**Form Validation:**
- Inline error messages below each field in Error color
- Required field indicators (asterisk in label)
- Real-time validation on blur
- Email format validation
- Date range validation (end date after start date)
- Numeric validation for amounts and account numbers

**Labels:**
- Font weight: 500
- Small text size (text-sm)
- Margin bottom: mb-2
- Required asterisk in Error color

### E. Interactions & States

**Loading State:**
- Overlay with blur backdrop during submission
- Centered spinner with "Submitting claim..." text
- Disabled form inputs

**Hover States:**
- Inputs: Border color brightens slightly
- Buttons: Background darkens 10%

**Focus States:**
- Inputs: Primary color ring (ring-2)
- Clear visual indicator for keyboard navigation

**Success Flow:**
- Success message display at top
- Form fields clear automatically
- Brief confetti or checkmark animation
- "Submit Another Claim" option

## Layout Structure

**Header:**
- Page title: "Travel Claim Submission"
- Subtitle: "Please fill in all required fields to submit your claim"
- Optional company logo placeholder (top-left)

**Form Sections:**
Organized in vertical stack with clear section headers and dividing lines between sections

**Footer:**
- Minimal: "Need help? Contact HR" link
- Privacy notice: "Your information is securely transmitted"

## Responsive Behavior
- Mobile (< 768px): Single column, full-width inputs, p-4 padding
- Desktop (≥ 768px): Centered form container, p-8 padding, max-w-3xl
- Grid layout for related fields (e.g., start/end date side-by-side on desktop)

## Professional Trust Signals
- SSL/Security badge near banking information section
- "Secure submission" text with lock icon near submit button
- Professional, corporate color scheme
- Clear data handling information