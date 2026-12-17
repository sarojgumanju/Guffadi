import authService from "../services/auth.service.js";

const signup = async (req, res) => {
    try {
        const user = await authService.signup(req.body);
    } catch (error) {
        
    }
};

const login = async (req, res) => {

};

const logout = async (req, res) => {

};

export default {signup, login, logout};