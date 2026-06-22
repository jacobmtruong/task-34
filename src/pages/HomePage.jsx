import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import PageTitle from "../components/PageTitle";
import FeatureList from "../components/organisms/FeatureList";
import CourseList from "../components/organisms/CourseList";
import CardWrapper from "../components/CardWrapper";
import LayoutSection from "../components/LayoutSection";
import QuickActionsPanel from "../components/QuickActionsPanel";
import StudyTodo from "../components/StudyTodo";
import LevelFilter from "../components/LevelFilter";
import CategoryFilter from "../components/CategoryFilter";
import SearchBox from "../components/SearchBox";
import CourseTabs from "../components/CourseTabs";
import SelectedCoursesSummary from "../components/SelectedCoursesSummary";
import CoursesStats from "../components/CoursesStats";
import LearningPlanBoard from "../components/LearningPlanBoard";

function HomePage() {
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "ReactJS",
      teacher: "Jacob",
      duration: "20 giờ",
      level: "Beginner",
      category: "programming",
      isFeatured: true,
    },
    {
      id: 2,
      title: "NodeJS",
      teacher: "John",
      duration: "15 giờ",
      level: "Intermediate",
      category: "programming",
      isFeatured: false,
    },
    {
      id: 3,
      title: "React Advanced",
      teacher: "Anna",
      duration: "25 giờ",
      level: "Advanced",
      category: "programming",
      isFeatured: true,
    },
    {
      id: 4,
      title: "Tư duy tích cực",
      teacher: "Tony",
      duration: "8 giờ",
      level: "Beginner",
      category: "mentality",
      isFeatured: false,
    },
    {
      id: 5,
      title: "Quản lý tài chính",
      teacher: "David",
      duration: "12 giờ",
      level: "Intermediate",
      category: "economy",
      isFeatured: false,
    },
  ]);

  const [searchText, setSearchText] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedCourseIds, setSelectedCourseIds] = useState([]);
  const [favoriteCourseIds, setFavoriteCourseIds] = useState([]);

  const filteredCourses = courses.filter((course) => {
    const keyword = searchText.toLowerCase();

    const matchSearch =
      course.title.toLowerCase().includes(keyword) ||
      course.teacher.toLowerCase().includes(keyword);

    const matchLevel =
      selectedLevel === "All" || course.level === selectedLevel;

    const matchCategory =
      selectedCategory === "all" || course.category === selectedCategory;

    return matchSearch && matchLevel && matchCategory;
  });

  const displayCourses = filteredCourses.filter((course) => {
    if (activeTab === "featured") {
      return course.isFeatured === true;
    }

    if (activeTab === "beginner") {
      return course.level === "Beginner";
    }

    return true;
  });

  const selectedCourses = courses.filter((course) =>
    selectedCourseIds.includes(course.id),
  );

  function handleAddCourse() {
    const newCourse = {
      id: Date.now(),
      title: "Demo Course",
      teacher: "Demo Teacher",
      duration: "10 giờ",
      level: "Beginner",
      category: "programming",
      isFeatured: false,
    };

    setCourses([...courses, newCourse]);
  }

  function handleRemoveLastCourse() {
    setCourses(courses.slice(0, -1));
  }

  function handleToggleSelect(courseId) {
    if (selectedCourseIds.includes(courseId)) {
      setSelectedCourseIds(selectedCourseIds.filter((id) => id !== courseId));
    } else {
      setSelectedCourseIds([...selectedCourseIds, courseId]);
    }
  }

  function handleToggleFavorite(courseId) {
    if (favoriteCourseIds.includes(courseId)) {
      setFavoriteCourseIds(favoriteCourseIds.filter((id) => id !== courseId));
    } else {
      setFavoriteCourseIds([...favoriteCourseIds, courseId]);
    }
  }

  useEffect(() => {
    console.log("Courses page mounted");

    console.log("Loading courses...");
  }, []);

  useEffect(() => {
    console.log("Search term changed:", searchText);

    localStorage.setItem("courseSearch", searchText);
  }, [searchText]);

  return (
    <MainLayout>
      <div className="container">
        <PageTitle />

        <p className="intro-text mx-auto text-center">
          Đây là nội dung chính của trang. Project này dùng Bootstrap, CSS,
          props, children và atomic design để tạo giao diện React dễ mở rộng.
        </p>

        <CardWrapper title="Các điểm nổi bật">
          <FeatureList />
        </CardWrapper>

        <LayoutSection
          title="Việc học hôm nay"
          subtitle="Thêm, hoàn thành hoặc xóa các việc cần học"
        >
          <StudyTodo />
          <LearningPlanBoard />
        </LayoutSection>

        <LayoutSection
          title="Danh sách khóa học"
          subtitle="Chọn khóa học phù hợp với bạn"
        >
          <QuickActionsPanel />

          <CoursesStats
            courses={courses}
            favoriteCourseIds={favoriteCourseIds}
            selectedCourseIds={selectedCourseIds}
          />

          <SearchBox value={searchText} onChange={setSearchText} />

          <LevelFilter
            selectedLevel={selectedLevel}
            onChangeLevel={setSelectedLevel}
          />

          <CategoryFilter
            selectedCategory={selectedCategory}
            onChangeCategory={setSelectedCategory}
          />

          <CourseTabs activeTab={activeTab} onChangeTab={setActiveTab} />

          <div className="alert alert-warning">
            Bạn đã yêu thích {favoriteCourseIds.length} khóa học
          </div>

          <SelectedCoursesSummary selectedCourses={selectedCourses} />

          <button className="btn btn-success mb-3" onClick={handleAddCourse}>
            Thêm khóa học demo
          </button>

          <button
            className="btn btn-outline-danger mb-3 ms-2"
            onClick={handleRemoveLastCourse}
          >
            Xóa khóa học cuối
          </button>

          <CourseList
            courses={displayCourses}
            selectedCourseIds={selectedCourseIds}
            onToggleSelect={handleToggleSelect}
            favoriteCourseIds={favoriteCourseIds}
            onToggleFavorite={handleToggleFavorite}
          />
        </LayoutSection>
      </div>
    </MainLayout>
  );
}

export default HomePage;
