# Authentication Setup Guide

## Overview

This application implements a dual authentication system with separate login pages for students and admins, powered by Replit Auth.

## User Roles

### Student
- Default role for all new users
- Access to: Dashboard, Problems, Problem Detail, Leaderboard, Profile
- Cannot access admin features

### Admin
- Restricted role for authorized users only
- Access to: All student features + Admin dashboard
- Can upload problems and monitor student progress

## Login Pages

### Student Login
- URL: `/login` or `https://your-repl-url.com/login`
- Endpoint: `/api/login`
- All users can access this page

### Admin Login
- URL: `/admin/login` or `https://your-repl-url.com/admin/login`
- Endpoint: `/api/admin/login`
- Only users in the admin allowlist can gain admin privileges

## Admin Access Control

Admin access is controlled via an **admin email allowlist** using the `ADMIN_EMAILS` environment variable.

### Setting Up Admins

1. Open your Repl's Secrets tab (🔒 icon in the sidebar)
2. Add a new secret:
   - **Key**: `ADMIN_EMAILS`
   - **Value**: Comma-separated list of admin email addresses

**Example:**
```
admin@university.edu,professor@university.edu,ta@university.edu
```

### Important Notes

- Only emails in the `ADMIN_EMAILS` list can become admins
- Emails are case-sensitive and must match the Replit account email exactly
- Users must log in through the admin login page (`/admin/login`) to be granted admin privileges
- Existing students can be promoted to admin by adding their email to the list and having them log in through `/admin/login`
- Admins retain their admin role even if they accidentally log in through the student login page

## Security Features

1. **Email Allowlist Verification**: Admin role is only granted if:
   - User logs in through `/api/admin/login`, AND
   - User's Replit email is in the `ADMIN_EMAILS` environment variable

2. **Role Persistence**: Once a user is granted admin privileges, they retain that role across sessions

3. **Protected Routes**: 
   - Backend API routes under `/api/admin/*` require admin role
   - Frontend admin pages are protected by role-based route guards

4. **No Privilege Escalation**: Regular students cannot gain admin access by simply visiting `/admin/login` unless their email is in the allowlist

## Testing the Authentication

### To Test Student Access:
1. Log in through `/login`
2. You should see: Dashboard, Problems, Leaderboard, Profile
3. You should NOT see: Admin menu item or admin dashboard

### To Test Admin Access:
1. Add your Replit account email to `ADMIN_EMAILS` environment variable
2. Log in through `/admin/login`
3. You should see: All student features + Admin menu item
4. Click "Admin" in the sidebar to access the admin dashboard

## Troubleshooting

### Problem: User logged in through admin page but still shows as student

**Solution**: 
- Verify the user's email is correctly added to `ADMIN_EMAILS`
- Ensure there are no extra spaces in the email list
- Check that the email matches the user's Replit account email exactly (case-sensitive)
- Log out and log in again through `/admin/login`

### Problem: Admin menu not showing up

**Solution**:
- Verify you logged in through `/admin/login` (not `/login`)
- Check that your role is set to "admin" in the database
- Clear browser cache and refresh the page

## Database Schema

The users table includes a `role` column:
- Type: `varchar` with enum `["student", "admin"]`
- Default: `"student"`
- This column determines access permissions throughout the application
