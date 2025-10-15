import multer from 'multer';
import path from 'path';
// Configuration du stockage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        // Générer un nom unique pour le fichier
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const extension = path.extname(file.originalname);
        const basename = path.basename(file.originalname, extension);
        cb(null, `${basename}-${uniqueSuffix}${extension}`);
    }
});
// Filtre pour accepter seulement les images
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
        return cb(null, true);
    }
    else {
        cb(new Error('Seuls les fichiers image sont autorisés (jpeg, jpg, png, gif, webp)'));
    }
};
// Configuration multer pour les logos d'entreprise
export const uploadLogoEntreprise = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB max
    },
    fileFilter: fileFilter
}).single('logo');
// Middleware pour gérer les erreurs d'upload
export const handleUploadError = (error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                message: 'Le fichier est trop volumineux. Taille maximale autorisée : 5MB'
            });
        }
    }
    if (error.message.includes('fichiers image')) {
        return res.status(400).json({
            message: error.message
        });
    }
    next(error);
};
//# sourceMappingURL=upload.middleware.js.map