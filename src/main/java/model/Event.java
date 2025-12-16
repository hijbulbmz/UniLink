package model;

public class Event {
    private int id;
    private String eventName;
    private String description;
    private String category;
    private double budget;
    private String organizerId;
    private String organizerName;
    private String city;
    private String college;

    public Event() {}

    public Event(int id, String eventName, String description, String category, double budget, String organizerId) {
        this.id = id;
        this.eventName = eventName;
        this.description = description;
        this.category = category;
        this.budget = budget;
        this.organizerId = organizerId;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getEventName() { return eventName; }
    public void setEventName(String eventName) { this.eventName = eventName; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public double getBudget() { return budget; }
    public void setBudget(double budget) { this.budget = budget; }

    public String getOrganizerId() { return organizerId; }
    public void setOrganizerId(String organizerId) { this.organizerId = organizerId; }

    public String getOrganizerName() { return organizerName; }
    public void setOrganizerName(String organizerName) { this.organizerName = organizerName; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getCollege() { return college; }
    public void setCollege(String college) { this.college = college; }
}

