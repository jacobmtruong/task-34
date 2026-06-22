import PageTitle from "./PageTitle";
import FeatureList from "./FeatureList";
import CourseList from "./CourseList";

function MainContent() {
  return (
    <main>
      <PageTitle />

      <p>Đây là nội dung chính của trang.</p>

      <FeatureList />

      <CourseList />
    </main>
  );
}

export default MainContent;
