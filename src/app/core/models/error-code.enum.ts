export type ToastSeverity = 'error' | 'warning' | 'info' | 'success';

interface ErrorMeta {
  message: string;
  severity: ToastSeverity;
}

export const ERROR_CODE_MAP: Record<string, ErrorMeta> = {
  AUTH_001: { message: 'Email ou mot de passe incorrect.', severity: 'error' },
  AUTH_002: { message: 'Votre session a expiré, reconnexion en cours...', severity: 'info' },
  AUTH_003: { message: 'Session invalide. Merci de vous reconnecter.', severity: 'error' },
  AUTH_004: { message: 'Veuillez vérifier votre adresse email avant de continuer.', severity: 'warning' },
  AUTH_005: { message: 'Votre compte a été suspendu. Contactez le support.', severity: 'error' },
  USER_001: { message: 'Utilisateur introuvable.', severity: 'error' },
  PROJ_001: { message: "Ce projet n'existe pas ou a été supprimé.", severity: 'error' },
  PROJ_002: { message: "Ce projet n'accepte plus de candidatures.", severity: 'warning' },
  APP_001: { message: 'Candidature introuvable.', severity: 'error' },
  APP_002: { message: 'Vous avez déjà postulé à ce projet.', severity: 'warning' },
  CONT_001: { message: 'Contrat introuvable.', severity: 'error' },
  REV_001: { message: 'Vous ne pouvez pas vous auto-évaluer.', severity: 'warning' },
  REV_002: { message: 'Une évaluation existe déjà pour ce contrat.', severity: 'warning' },
  SEC_001: { message: "Vous n'êtes pas autorisé à effectuer cette action.", severity: 'error' },
  VAL_001: { message: 'Certaines données saisies sont invalides.', severity: 'error' },
  VAL_002: { message: 'Cette adresse email est déjà utilisée.', severity: 'warning' },
  SRV_001: { message: 'Une erreur interne est survenue. Réessayez plus tard.', severity: 'error' },
};

export function resolveErrorMeta(code: string | undefined): ErrorMeta {
  if (code && ERROR_CODE_MAP[code]) return ERROR_CODE_MAP[code];
  return { message: 'Une erreur inattendue est survenue.', severity: 'error' };
}