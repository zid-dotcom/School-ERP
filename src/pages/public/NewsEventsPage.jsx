import React, { useState } from "react";
import { Search, Calendar, MapPin, Clock, Tag, ChevronRight, X } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Modal } from "../../components/common/Modal";
import { getNews, getEvents } from "../../services/storageService";

export const NewsEventsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeTab, setActiveTab] = useState("news"); // 'news' or 'events'
  const [selectedEvent, setSelectedEvent] = useState(null);

  const newsList = getNews();
  const eventList = getEvents();

  const categories = ["All", "Academics", "Achievements", "Sports", "Cultural", "Infrastructure", "Ceremony"];

  const filteredNews = newsList.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const filteredEvents = eventList.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
            Updates & Happening
          </span>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            News & Upcoming Events
          </h1>
          <p className="text-slate-600 text-sm">
            Stay updated with recent school developments, academic achievements, sports victories, and event schedules.
          </p>
        </div>

        {/* Tab & Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          
          {/* Tab buttons */}
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl w-full md:w-auto">
            <button
              onClick={() => setActiveTab("news")}
              className={`flex-1 md:flex-none px-5 py-2 text-xs font-bold rounded-lg transition-all ${
                activeTab === "news" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              School News ({filteredNews.length})
            </button>
            <button
              onClick={() => setActiveTab("events")}
              className={`flex-1 md:flex-none px-5 py-2 text-xs font-bold rounded-lg transition-all ${
                activeTab === "events" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Events Calendar ({filteredEvents.length})
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search news or events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 outline-none focus:border-emerald-500"
            />
          </div>

        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        {activeTab === "news" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((news) => (
              <Card key={news.id} hover className="p-0 overflow-hidden border border-slate-200 flex flex-col justify-between">
                <div>
                  <img src={news.image} alt={news.title} className="w-full h-48 object-cover" />
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="text-emerald-600 font-semibold">{news.category}</span>
                      <span>•</span>
                      <span>{news.date}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">{news.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{news.content || news.summary}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEvents.map((evt) => (
              <Card key={evt.id} hover className="p-0 overflow-hidden border border-slate-200 flex flex-col sm:flex-row">
                <img src={evt.image} alt={evt.title} className="w-full sm:w-48 h-48 sm:h-auto object-cover shrink-0" />
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                      {evt.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">{evt.title}</h3>
                    <p className="text-xs text-slate-500 line-clamp-2">{evt.description}</p>
                  </div>

                  <div className="space-y-1 pt-3 border-t border-slate-100 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{evt.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{evt.location}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedEvent(evt)}
                    className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 pt-2"
                  >
                    <span>View Event Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Event Detail Modal */}
        {selectedEvent && (
          <Modal isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)} title={selectedEvent.title}>
            <div className="space-y-4">
              <img src={selectedEvent.image} alt={selectedEvent.title} className="w-full h-56 object-cover rounded-xl" />
              <div className="flex items-center gap-2 text-xs">
                <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">{selectedEvent.category}</span>
                <span className="text-slate-500">{selectedEvent.date}</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{selectedEvent.description}</p>

              <div className="bg-slate-50 p-4 rounded-xl space-y-2 text-xs text-slate-600">
                <p><strong>Timing:</strong> {selectedEvent.time}</p>
                <p><strong>Venue:</strong> {selectedEvent.location}</p>
                <p><strong>Organized By:</strong> Green Valley Public School Event Committee</p>
              </div>
            </div>
          </Modal>
        )}

      </div>
    </div>
  );
};
