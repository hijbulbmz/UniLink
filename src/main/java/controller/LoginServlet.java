package controller;

import dao.UserDAO;
import model.User;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;
import java.io.IOException;

@WebServlet("/Login")
public class LoginServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String role = request.getParameter("role");
        String userId = request.getParameter("userId");
        String password = request.getParameter("password");

        UserDAO dao = new UserDAO();
        User user = dao.login(userId, password, role);

        if (user != null) {

            HttpSession session = request.getSession();
            session.setAttribute("user", user);

            if (role.equals("organizer")) {
                response.sendRedirect("pages/organizers/organizer_dashboard.html");
            } else {
                response.sendRedirect("pages/sponsors/sponsor_dashboard.html");
            }

        } else {
            response.sendRedirect("login.html?error=1");
        }
    }
}
