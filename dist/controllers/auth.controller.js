import userService from '../services/user.service';
class AuthController {
    async register(req, res) {
        try {
            const user = await userService.register(req.body);
            res.status(201).json(user);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async login(req, res) {
        try {
            const { email, password } = req.body;
            const result = await userService.login(email, password);
            res.json(result);
        }
        catch (error) {
            res.status(401).json({ error: error.message });
        }
    }
}
export default new AuthController();
//# sourceMappingURL=auth.controller.js.map