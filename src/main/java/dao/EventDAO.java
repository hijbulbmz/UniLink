package dao;

import model.Event;
import util.DBConnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

public class EventDAO {

    /**
     * Search events by name, city, or college
     */
    public List<Event> searchEvents(String searchTerm) {
        List<Event> events = new ArrayList<>();
        String sql = "SELECT e.*, u.name as organizerName, u.organization as college " +
                     "FROM events e " +
                     "LEFT JOIN users u ON e.organizerId = u.id " +
                     "WHERE e.eventName LIKE ? OR e.description LIKE ? " +
                     "OR u.organization LIKE ? OR e.city LIKE ? " +
                     "ORDER BY e.id DESC";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            String searchPattern = "%" + searchTerm + "%";
            ps.setString(1, searchPattern);
            ps.setString(2, searchPattern);
            ps.setString(3, searchPattern);
            ps.setString(4, searchPattern);

            ResultSet rs = ps.executeQuery();
            while (rs.next()) {
                Event event = mapResultSetToEvent(rs);
                events.add(event);
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }

        return events;
    }

    /**
     * Get all public events (for homepage display)
     */
    public List<Event> getAllEvents() {
        List<Event> events = new ArrayList<>();
        String sql = "SELECT e.*, u.name as organizerName, u.organization as college " +
                     "FROM events e " +
                     "LEFT JOIN users u ON e.organizerId = u.id " +
                     "ORDER BY e.id DESC LIMIT 20";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ResultSet rs = ps.executeQuery();
            while (rs.next()) {
                Event event = mapResultSetToEvent(rs);
                events.add(event);
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }

        return events;
    }

    /**
     * Helper method to map ResultSet to Event object
     */
    private Event mapResultSetToEvent(ResultSet rs) throws SQLException {
        Event event = new Event();
        event.setId(rs.getInt("id"));
        event.setEventName(rs.getString("eventName"));
        event.setDescription(rs.getString("description"));
        event.setCategory(rs.getString("category"));
        event.setBudget(rs.getDouble("budget"));
        event.setOrganizerId(rs.getString("organizerId"));
        
        // Get organizer name and college from joined user table
        if (rs.getString("organizerName") != null) {
            event.setOrganizerName(rs.getString("organizerName"));
        }
        if (rs.getString("college") != null) {
            event.setCollege(rs.getString("college"));
        }
        
        // Get city if column exists
        try {
            event.setCity(rs.getString("city"));
        } catch (SQLException e) {
            // city column might not exist, ignore
        }

        return event;
    }
}

