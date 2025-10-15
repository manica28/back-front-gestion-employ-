import type { Request, Response, NextFunction } from 'express';
import {verifyAccessToken} from '../utils/jwt';
import { log } from 'node:console';


export const authMiddleware = (req:Request , res: Response , next : NextFunction) =>{
    const authHeader = req.headers.authorization ;
    if(!authHeader){
           console.log('Aucun auth header trouvé! ');
           return res.status(401).json({message:'Token manqunat'});
    }

    const token = authHeader.split(" ")[1]; // Il extrait le token JWT du header (apres le mot "Bearer").
    console.log('🎫 Extracted token:', token ? 'Present' : 'Missing');

    try {
        const decoded = verifyAccessToken(token!); // pour décoder et verifier le token.
        console.log('DEBUG: Token decoded successfully:', decoded);

        (req as any).user = decoded; // Si le token est valide il ajoute les infos de l'utilisateur décodées dans req.user
        return next();
    }
    catch (error) {
        console.error("Verification du token echouée:", error);
        res.status(403).json({message : "Token invalide ou expiré"})
    }
};

// La méthode .split(" ") en JavaScript permet de découper une chaîne de caractères
//  en un tableau, en utilisant l’espace (" ") comme séparateur.

// [1] récupère le token JWT (la partie après "Bearer").
