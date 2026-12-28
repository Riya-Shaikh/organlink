/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} email
 * @property {string} firstName
 * @property {string} lastName
 * @property {'donor' | 'recipient' | 'doctor' | 'admin'} role
 * @property {string} [phone]
 * @property {string} [city]
 * @property {string} [state]
 * @property {string} createdAt
 */

/**
 * @typedef {Object} Donor
 * @property {string} id
 * @property {string} userId
 * @property {string} bloodGroup
 * @property {string[]} organs
 * @property {string} medicalHistory
 * @property {number} age
 * @property {number} weight
 * @property {number} height
 * @property {string} emergencyContact
 * @property {boolean} isActive
 * @property {string} lastUpdated
 */

/**
 * @typedef {Object} Recipient
 * @property {string} id
 * @property {string} userId
 * @property {string} requiredOrgan
 * @property {string} bloodGroup
 * @property {'low' | 'medium' | 'high' | 'critical'} urgencyLevel
 * @property {string} medicalHistory
 * @property {string} doctorRecommendation
 * @property {string} waitingSince
 * @property {boolean} isActive
 */

/**
 * @typedef {Object} Story
 * @property {string} id
 * @property {string} title
 * @property {string} content
 * @property {string} author
 * @property {string} authorRole
 * @property {string} [image]
 * @property {string} createdAt
 * @property {boolean} featured
 */

/**
 * @typedef {Object} Hospital
 * @property {string} id
 * @property {string} name
 * @property {string} address
 * @property {string} city
 * @property {string} state
 * @property {string} phone
 * @property {string} email
 * @property {string} [website]
 * @property {string[]} specialties
 * @property {boolean} verified
 * @property {number} rating
 */

/**
 * @typedef {Object} FAQ
 * @property {string} id
 * @property {string} question
 * @property {string} answer
 * @property {string} category
 */
