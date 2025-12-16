package controller;

import dao.UserDAO;
import model.User;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;
import java.io.IOException;

@WebServlet("/Signup")
public class SignupServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String role = request.getParameter("role");
        String name = request.getParameter("name");
        String email = request.getParameter("email");
        String password = request.getParameter("password");
        String organization = request.getParameter("organization");
        String phone = request.getParameter("phone");

        UserDAO dao = new UserDAO();

        // ------------------ Generate numeric ID ------------------
        int lastId = dao.getLastIdForRole(role);
        int newId = lastId + 1;

        // Validate range
        if (role.equals("organizer") && newId > 199) {
            response.sendRedirect("signup.html?error=limit");
            return;
        }
        if (role.equals("sponsor") && newId > 299) {
            response.sendRedirect("signup.html?error=limit");
            return;
        }

        String userId = String.valueOf(newId);

        // ------------------ Create User object ------------------
        User user = new User();
        user.setId(userId);
        user.setRole(role);
        user.setName(name);
        user.setEmail(email);
        user.setPassword(password);
        user.setOrganization(organization);
        user.setPhone(phone);

        // ------------------ Save to DB ------------------
        boolean ok = dao.signup(user);

        if (ok) {
            response.sendRedirect("login.html?success=1&userId=" + userId);
        } else {
            response.sendRedirect("signup.html?error=1");
        }
    }
}
