/**
 * GOOGLE APPS SCRIPT — Notifications commande moncefpro
 *
 * 1. Ouvrez https://script.google.com
 * 2. Ouvrez le projet lié à votre formulaire contact (même URL exec)
 * 3. Remplacez doPost() par ce code (ou fusionnez avec votre handler contact)
 * 4. Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone
 * 5. Copiez la nouvelle URL dans Admin > WhatsApp > Notifications (si changée)
 */

function doPost(e) {
  try {
    var p = e.parameter || {};
    if (p.form_type === 'new_order') {
      return handleNewOrder_(p);
    }
    return handleContactForm_(p);
  } catch (err) {
    return json_({ result: 'error', message: String(err) });
  }
}

function handleNewOrder_(p) {
  var adminEmail = p.admin_email || Session.getActiveUser().getEmail() || 'VOTRE_EMAIL@gmail.com';
  var shortId = p.order_short_id || (p.order_id || '').substring(0, 8);
  var subject = '🛒 Nouvelle commande #' + shortId + ' — moncefpro';

  var body = [
    'Nouvelle commande sur moncefpro',
    '=============================',
    'ID: ' + (p.order_id || ''),
    'Réf: #' + shortId,
    'Date: ' + (p.created_at || new Date().toISOString()),
    '',
    'Client: ' + (p.customer_name || ''),
    'Téléphone: ' + (p.customer_phone || ''),
    'Email: ' + (p.customer_email || '—'),
    'Ville: ' + (p.customer_city || ''),
    'Adresse: ' + (p.customer_address || ''),
    '',
    'Produits:',
    p.items_summary || '',
    '',
    'Total: ' + (p.total_price || '0') + ' DH',
    'Livraison: ' + (p.shipping_cost || '30') + ' DH'
  ].join('\n');

  if (p.coupon_code) {
    body += '\nCode promo: ' + p.coupon_code + ' (-' + (p.discount_amount || '0') + ' DH)';
  }

  MailApp.sendEmail(adminEmail, subject, body);

  if (p.customer_email) {
    var customerSubject = 'Confirmation commande #' + shortId + ' — moncefpro';
    var customerBody = [
      'Salam ' + (p.customer_name || '') + ',',
      '',
      'Merci pour votre commande sur moncefpro !',
      'Numéro de commande: #' + shortId,
      'Total: ' + (p.total_price || '0') + ' DH',
      '',
      'Notre équipe vous contactera sous 24h pour confirmer la livraison.',
      '',
      'moncefpro'
    ].join('\n');
    MailApp.sendEmail(p.customer_email, customerSubject, customerBody);
  }

  return json_({ result: 'success' });
}

function handleContactForm_(p) {
  // Gardez votre logique contact existante ici si vous en aviez une.
  // Exemple minimal:
  var email = p.email || p.admin_email;
  if (email) {
    MailApp.sendEmail(email, 'Contact moncefpro: ' + (p.subject || 'Message'), p.message || '');
  }
  return json_({ result: 'success' });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
