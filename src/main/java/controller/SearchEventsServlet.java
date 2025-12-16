package controller;

import dao.EventDAO;
import model.Event;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

@WebServlet("/SearchEventsServlet")
public class SearchEventsServlet extends HttpServlet {

    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String searchTerm = request.getParameter("q");
        
        if (searchTerm == null || searchTerm.trim().isEmpty()) {
            // If no search term, return all events
            searchTerm = "";
        }

        EventDAO eventDAO = new EventDAO();
        List<Event> events;

        if (searchTerm.trim().isEmpty()) {
            events = eventDAO.getAllEvents();
        } else {
            events = eventDAO.searchEvents(searchTerm.trim());
        }

        // Convert to JSON manually
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        
        PrintWriter out = response.getWriter();
        out.print("{\"events\":[");
        
        for (int i = 0; i < events.size(); i++) {
            Event event = events.get(i);
            if (i > 0) out.print(",");
            out.print("{");
            out.print("\"id\":" + event.getId() + ",");
            out.print("\"eventName\":\"" + escapeJson(event.getEventName()) + "\",");
            out.print("\"name\":\"" + escapeJson(event.getEventName()) + "\",");
            out.print("\"description\":\"" + escapeJson(event.getDescription()) + "\",");
            out.print("\"category\":\"" + escapeJson(event.getCategory()) + "\",");
            out.print("\"budget\":" + event.getBudget() + ",");
            out.print("\"requiredBudget\":" + event.getBudget() + ",");
            out.print("\"organizerId\":\"" + escapeJson(event.getOrganizerId()) + "\",");
            out.print("\"organizerName\":\"" + escapeJson(event.getOrganizerName()) + "\",");
            out.print("\"city\":\"" + escapeJson(event.getCity()) + "\",");
            out.print("\"college\":\"" + escapeJson(event.getCollege()) + "\"");
            out.print("}");
        }
        
        out.print("],\"count\":" + events.size() + "}");
        out.flush();
    }

    private String escapeJson(String str) {
        if (str == null) return "";
        return str.replace("\\", "\\\\")
                  .replace("\"", "\\\"")
                  .replace("\n", "\\n")
                  .replace("\r", "\\r")
                  .replace("\t", "\\t");
    }
}

