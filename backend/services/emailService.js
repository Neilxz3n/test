const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT) || 587,
  secure: process.env.EMAIL_SECURE === 'true',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendMail = async (to, subject, html) => {
  try {
    const fromName = process.env.EMAIL_FROM_NAME || 'Campus Lost & Found';
    const mailOptions = {
      from: `"${fromName}" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email send failed:', error.message);
    return { success: false, error: error.message };
  }
};

const getClaimApprovedTemplate = (userName, itemName, pickupLocation) => {
  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; border-radius: 16px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">Campus Lost & Found</h1>
        <p style="color: rgba(255,255,255,0.9); margin-top: 8px;">Claim Approved!</p>
      </div>
      <div style="padding: 30px;">
        <p style="color: #334155; font-size: 16px;">Hello <strong>${userName}</strong>,</p>
        <p style="color: #475569;">Your claim for <strong>${itemName}</strong> has been <span style="color: #10b981; font-weight: bold;">APPROVED</span>.</p>
        <div style="background: #e0f2fe; border-radius: 12px; padding: 20px; margin: 20px 0;">
          <p style="margin: 0; color: #0369a1;"><strong>Pickup Location:</strong> ${pickupLocation || 'Campus Lost & Found Office'}</p>
          <p style="margin: 8px 0 0; color: #0369a1;"><strong>Please bring:</strong> Valid campus ID</p>
        </div>
        <p style="color: #64748b; font-size: 14px;">If you have questions, contact the Lost & Found office.</p>
      </div>
      <div style="background: #f1f5f9; padding: 20px; text-align: center;">
        <p style="color: #94a3b8; font-size: 12px; margin: 0;">Campus Lost & Found Management System</p>
      </div>
    </div>
  `;
};

const getClaimRejectedTemplate = (userName, itemName, reason) => {
  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; border-radius: 16px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">Campus Lost & Found</h1>
        <p style="color: rgba(255,255,255,0.9); margin-top: 8px;">Claim Update</p>
      </div>
      <div style="padding: 30px;">
        <p style="color: #334155; font-size: 16px;">Hello <strong>${userName}</strong>,</p>
        <p style="color: #475569;">Your claim for <strong>${itemName}</strong> has been <span style="color: #ef4444; font-weight: bold;">REJECTED</span>.</p>
        <div style="background: #fef2f2; border-radius: 12px; padding: 20px; margin: 20px 0;">
          <p style="margin: 0; color: #991b1b;"><strong>Reason:</strong> ${reason || 'Insufficient verification details provided.'}</p>
        </div>
        <p style="color: #64748b; font-size: 14px;">You may submit a new claim with additional proof of ownership.</p>
      </div>
      <div style="background: #f1f5f9; padding: 20px; text-align: center;">
        <p style="color: #94a3b8; font-size: 12px; margin: 0;">Campus Lost & Found Management System</p>
      </div>
    </div>
  `;
};

module.exports = { sendMail, getClaimApprovedTemplate, getClaimRejectedTemplate };
