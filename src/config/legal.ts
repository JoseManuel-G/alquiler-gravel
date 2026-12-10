const policies = {
  approved: false,
  privacyContact: "",
  retention: "",
  processingBasis: "",
  recipientsAndTransfers: "",
  privacyRights: "",
  cookieInventory: "",
}

// The legal pages and release checks read these values on the server.
export function legalDetails() {
  return {
    ...policies,
    operator: process.env.HABITA_LEGAL_OPERATOR?.trim() || "",
    taxId: process.env.HABITA_LEGAL_TAX_ID?.trim() || "",
    address: process.env.HABITA_LEGAL_ADDRESS?.trim() || "",
  }
}

export function legalReady() {
  const { approved, ...details } = legalDetails()
  return approved && Object.values(details).every(value => value.trim())
}
