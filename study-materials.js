
document.addEventListener("DOMContentLoaded", function () {
      const menuBtn = document.getElementById("menuBtn");
      const navMenu = document.getElementById("navMenu");

      function closeNavMenu() {
        if (!menuBtn || !navMenu) return;
        navMenu.classList.remove("open");
        menuBtn.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");
      }

      if (menuBtn && navMenu) {
        menuBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          const isOpen = navMenu.classList.toggle("open");
          menuBtn.classList.toggle("active", isOpen);
          menuBtn.setAttribute("aria-expanded", String(isOpen));
          menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        });

        navMenu.querySelectorAll("a, button").forEach(function (item) {
          item.addEventListener("click", closeNavMenu);
        });

        document.addEventListener("click", function (e) {
          if (!navMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            closeNavMenu();
          }
        });
      }

      const modal = document.getElementById("admissionModal");
      const closeModalBtn = document.getElementById("closeModalBtn");
      const admissionForm = document.getElementById("admissionForm");
      const submitBtn = document.getElementById("submitAdmissionBtn");
      const formStatus = document.getElementById("formStatus");
      const appTypeSelect = document.getElementById("applicationType");
      const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzU9Cbd0TIp7EEUlqYNme_69dUDGJDISvu7CJDl0ESki5In64Xnlo5R_t-T-7Hacf9VLw/exec";

      function openModal(type) {
        if (type && appTypeSelect) appTypeSelect.value = type;
        formStatus.className = "form-status";
        formStatus.textContent = "";
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      }

      function closeModal() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      }

      document.querySelectorAll(".open-admission-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          openModal(btn.getAttribute("data-type") || "New Admission");
        });
      });

      if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          closeNavMenu();
          if (modal.classList.contains("open")) closeModal();
        }
      });

      admissionForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL === "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL") {
          formStatus.className = "form-status success";
          formStatus.textContent = "Form details captured! Connect your Google Sheet URL whenever you are ready.";
          return;
        }
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting...";
        formStatus.className = "form-status";

        try {
          await fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            body: new FormData(admissionForm)
          });
          formStatus.className = "form-status success";
          formStatus.textContent = "Thank you! Your application has been submitted successfully.";
          admissionForm.reset();
          setTimeout(closeModal, 2200);
        } catch (error) {
          formStatus.className = "form-status error";
          formStatus.textContent = "Submission failed. Please check your internet connection and try again.";
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "Submit Application";
        }
      });
    });
const rcStudyTree = [
  {
    id: "ncert-books",
    title: "NCERT Books",
    subtitle: "Class 8 se 12 tak sabhi classes aur subjects ki NCERT books",
    icon: "📘",
    children: [
      {
        id: "class-8",
        title: "Class 8",
        subtitle: "Class 8 NCERT All Subjects",
        icon: "🎓",
        children: []
      },
      {
        id: "class-9",
        title: "Class 9",
        subtitle: "Class 9 NCERT All Subjects",
        icon: "🎓",
        children: [
          {
            id: "c9-science",
            title: "Science",
            subtitle: "Class 9 Science NCERT",
            icon: "🧪",
            files: [
              
            ]
          },
          {
            id: "c9-maths",
            title: "Mathematics",
            subtitle: "Class 9 Mathematics NCERT",
            icon: "📐",
            files: [

            ]
          },
          {
            id: "c9-sst",
            title: "Social Science",
            subtitle: "Class 9 Social Science NCERT",
            icon: "🗺️",
            children: [
              {
                id: "c9-sst-history",
                title: "History",
                subtitle: "India and the Contemporary World - I",
                icon: "🏛️",
                files: [

                ]
              },
              {
                id: "c9-sst-geography",
                title: "Geography",
                subtitle: "Contemporary India - I",
                icon: "🗺️",
                files: [

                ]
              },
              {
                id: "c9-sst-civics",
                title: "Political Science",
                subtitle: "Democratic Politics - I",
                icon: "⚖️",
                files: [

                ]
              },
              {
                id: "c9-sst-economics",
                title: "Economics",
                subtitle: "Economics",
                icon: "📊",
                files: [

                ]
              }
            ]
          }
        ]
      },
      {
        id: "class-10",
        title: "Class 10",
        subtitle: "Class 10 NCERT All Subjects",
        icon: "🎓",
        children: [
          {
            id: "c10-science",
            title: "Science",
            subtitle: "Class 10 Science NCERT",
            icon: "⚗️",
            files: [

            ]
          },
          {
            id: "c10-maths",
            title: "Mathematics",
            subtitle: "Class 10 Mathematics NCERT",
            icon: "📐",
            files: [

            ]
          },
          {
            id: "c10-sst",
            title: "Social Science",
            subtitle: "Class 10 Social Science NCERT",
            icon: "🌍",
            children: [
              {
                id: "c10-sst-history",
                title: "History",
                subtitle: "India and the Contemporary World - II",
                icon: "🏛️",
                files: [
                  { name: "10th (History) Chapter 1", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1UhfCBPj1Zm-yb18ZU0onSn4JrivBiWMl/view?usp=drivesdk" },
                  { name: "10th (History) Chapter 2", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/11L2Ulbhys0HPRKYlqVBpkS5JvCePNYX3/view?usp=drivesdk" },
                  { name: "10th (History) Chapter 3", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1EbB6c9cTeGKd9KS6SUXvcXUMqaHBulYE/view?usp=drivesdk" },
                  { name: "10th (History) Chapter 4", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1Q9EGjpabfg7bNUqRDIyqawUviF1swDeo/view?usp=drivesdk" },
                  { name: "10th (History) Chapter 5", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1ifUyeOlo9Sfu-aSQl6q2-yRvwWxu7mBq/view?usp=drivesdk" },
                  { name: "10th (History) Chapter 6", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1KIf3G9wk1zO7h7U-SvekkFHaV2BAt_O-/view?usp=drivesdk" },
                  { name: "10th (History) Chapter 7", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1AfSp2JRIPX2yeUsDs-lkDRyjYl7didUE/view?usp=drivesdk" },
                  { name: "10th (History) Chapter 8", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1oCn7o7vY38yvq29rS1YK-LcofkuN2332/view?usp=drivesdk" }
                ]
              },
              {
                id: "c10-sst-geography",
                title: "Geography",
                subtitle: "Contemporary India - II",
                icon: "🗺️",
                files: [
                  { name: "10th (Geography) Chapter 1", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1rp6XfBqDq21TzRtiQ6TK-RIebn4-_2uP/view?usp=drivesdk" },
                  { name: "10th (Geography) Chapter 2", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1dAr_mZv88i2c8m9V5pjaSaY7rsq8V4R2/view?usp=drivesdk" },
                  { name: "10th (Geography) Chapter 3", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1b6vTk0_HaYsaqw51MGrbjRhjl349zjjQ/view?usp=drivesdk" },
                  { name: "10th (Geography) Chapter 4", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1_XuduozIVuZYRahHUQRfrhxhr2lCYSsA/view?usp=drivesdk" },
                  { name: "10th (Geography) Chapter 5", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1X9A9eUsRB3OxV9lvsa7S1dhxEA5S8mNN/view?usp=drivesdk" },
                  { name: "10th (Geography) Chapter 6", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1HJYWrjbRMyH2LDB-3vV9uqYcZBwckcOK/view?usp=drivesdk" },
                  { name: "10th (Geography) Chapter 7", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1x-STQZNQrCkTKla8NtwbH2nPKnoOpHSd/view?usp=drivesdk " }
                ]
              },
              {
                id: "c10-sst-civics",
                title: "Political Science",
                subtitle: "Democratic Politics - II",
                icon: "⚖️",
                files: [

                ]
              },
              {
                id: "c10-sst-economics",
                title: "Economics",
                subtitle: "Understanding Economic Development",
                icon: "📊",
                files: [

                ]
              }
            ]
          }
        ]
      },
      {
        id: "class-11",
        title: "Class 11",
        subtitle: "Class 11 NCERT All Subjects",
        icon: "🎓",
        children: [
          {
            id: "c11-physics",
            title: "Physics",
            subtitle: "Class 11 Physics NCERT",
            icon: "⚡",
            files: [
              
            ]
          },
          {
            id: "c11-chemistry",
            title: "Chemistry",
            subtitle: "Class 11 Chemistry NCERT",
            icon: "🧪",
            files: [
              
            ]
          },
          {
            id: "c11-maths",
            title: "Mathematics",
            subtitle: "Class 11 Mathematics NCERT",
            icon: "📐",
            files: [

            ]
          },
          {
            id: "c11-biology",
            title: "Biology",
            subtitle: "Class 11 Biology NCERT",
            icon: "🧬",
            files: [

            ]
          }
        ]
      },
      {
        id: "class-12",
        title: "Class 12",
        subtitle: "Class 12 NCERT All Subjects",
        icon: "🎓",
        children: [
          {
            id: "c12-physics",
            title: "Physics",
            subtitle: "Class 12 Physics NCERT",
            icon: "⚡",
            files: [
              { name: "Class 12 (Physics) Chapter 1", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1QlrmuvQ9thbebAZAWTFKL9XijCULf76S/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 2", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1I5lksIWouNOi_q0enmK_PaBUuMjiqJ7Y/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 3", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1b4iUxN88wOUkZvzJLSU9A_5UdBQrJG0N/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 4", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1uG1llw00bn48FqbT68GwF-u3W67GwnJe/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 5", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1rLGXoFkBgd6MQW0Ofu_mniSkDFijhqtn/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 6", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1gwy_1tUTCgwewgIg3nh1FRw9JSwNUm0a/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 7", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1DVaDXf7WM4cOFInNN2jC65_tUFQsqndL/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 8", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1hZR-WJyucH-tZQX9B03Z2dsH8bG0K1KO/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 9", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/16U1MIBa8jIM2Xfot2SzKMDUCNFrysske/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 10", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1pEnshJB6cTI66VULZMY5uEV4hYKA0dQy/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 11", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1P2ZfJwX8Iw4WEq_cO82WYnLRTNwYi_G_/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 12", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1uTlUeTDhWHB22r_OiaV6iEkbM7zHtwDv/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 13", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1rcS6olLJCdMtE0K7Cc0AyzlsPUpVwcN3/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 14", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1z8x5WdtFs3EBYA27z6ylYqxAbxje4psF/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 15", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1NgRpanC6ZIUFrxv39oA9ZsLLRjA4VhJ7/view?usp=drivesdk" }
            ]
          },
          {
            id: "c12-chemistry",
            title: "Chemistry",
            subtitle: "Class 12 Chemistry NCERT",
            icon: "🧪",
            files: [
              { name: "Class 12 (Chemistry) Chapter 1", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1JSAzfBg6EGKVoXSBdz53uiDNw8M8FZR3/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 2", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1xtlnLybo4MDtm9ustepoM-soh6zDgqJr/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 3", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1dpC2Me0KHcRr-J72LCtmGkq3lG1JBxUb/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 4", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1eOYSL1jaAL0hBAJLJDS8b5IaxK1Dwzt5/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 5", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1M8ubU9XETqQzNVKMYv4EO9z6MvMA8Q5j/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 6", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1-AfdJJ50owhdsW5MFGnT5rN4GIlwKaM6/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 7", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1keIWkCLP7AHUfQG72q2PVs1noSeb1hUs/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 8", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1DDDRjH7EQJOnnMfLfIa-APj-NDwJ6SA_/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 9", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1OmVX3LITv-dTFyPOBfj5ImEF8XP5zftC/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 10", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/14YIWcEP6sVjr0Hv8i6-CZDG4epLjJ_aH/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 11", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1tyOsqepW2AzkUcNr6Y6YkLSiXbZ9qRuM/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 12", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1sRheBh6CvB1vewVkuQHGmazWmk9PEn_K/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 13", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1_XUsQ-0FoKp8DmCDV-aH6s4tnnfJMOJJ/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 14", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1euLkGwBqPzOg5oIMWXtSxf55MnGaYykr/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 15", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1Q_I67HjMdBWghtNVdS2mufZY5rsJdCCh/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 16", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1aJe6F6AQUrXLvrxpq7-KBUUYvnmpMmIz/view?usp=drivesdk" }
            ]
          },
          {
            id: "c12-maths",
            title: "Mathematics",
            subtitle: "Class 12 Mathematics NCERT",
            icon: "📐",
            files: [
              { name: "Class 12 (Maths) Chapter 1", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1RZmzwEzgc313yvSmYbZSMoOMogd_i6pS/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 2", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1noUH-zB-vz0iHjFikKm2gCUO0xMopMkz/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 3", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1xtDRrdM19CO3MTf0PXuP8f8jf643rFjB/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 4", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1la_fO3ED5sD3gWGFE8CJca7hcMJUtrpq/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 5", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1-rXzgQ_hNmVL3Mub3bk2yS5bkBziTzuU/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 6", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1S7NDxoE062E2eVUEssBU8hzDZqjcK0Fr/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 7", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1uWmUNjxQe_YY4odkz7PcZWqGKpdIBwzj/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 8", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1hvTbcMJVVi6JZnTLWyLI08kroF2UcMM6/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 9", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1pTcU1DkaO0Xy530fryBLzfoGFxByZ7yx/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 10", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1Z1dLSPZ6UlsrxxzZt5q48G2l_g89ZTkw/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 11", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1i_iMz1Zrjd_zj0s_Tvfygz6tQq4SeGk5/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 12", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1veer1q3Dav3VQrnc4JDkmFGKDAUV2g3q/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 13", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/17S0QtwtNJQuFlWB0UqHUxFPLJ1Nr2hlc/view?usp=drivesdk" }
            ]
          },
          {
            id: "c12-biology",
            title: "Biology",
            subtitle: "Class 12 Biology NCERT",
            icon: "🧬",
            files: [
              { name: "Class 12 (Biology) Chapter 1", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1HbY71E2ckCIBoLO_dDavh2gkn8NaTtS8/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 2", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1AYCHy-N20nyaqN_mhOKy2mAh8jjAb4Ie/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 3", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1sziBxX2KHNYRe6NmEtmLKNxS2fO1jqYK/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 4", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1UPZkiry2guS4KMci8kvfHS3bTYc7AG4j/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 5", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/15ZB89f6XqPO9zwusnfxnHJMUWAlK8WMj/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 6", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1yh7okbzIB1uxyYcrUOpPA3C3dr1ZrXM0/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 7", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1AK8sCRbway9opkaeHY3f52ehZcoZjIT-/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 8", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1h9X9F0GX8EPlhJfTaxNRZj_AidEaZ3ZQ/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 9", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1uh9VkUSafoMnLMysilEpEvNjvGPgsHs7/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 10", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1OCi-szWzjXxiopLefIV0R33taKDKBQ0C/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 11", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1sGBnaEcEzUfYZYmgkRQDftrLxONTDYlF/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 12", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1shQFwudTwLJbwCuCYCqMAqqXFlpHl2pw/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 13", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1UjL1S2siC1vvqum7Y4yLXEvRF6nrXu1w/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 14", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1GvYP80gLLYzUNnhASSZjN7Pdh7ETbkh4/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 15", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1p9Tmel42FyEApYEcIEZVhimukb5TGyf3/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 16", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1aOaFHcizdxYCPj-odXYmC-eG-nXgyRU5/view?usp=drivesdk" }
            ]
          }
        ]
      }
    ]
  },
  //*model paper 
  {
    id: "model-paper",
    title: "Model Paper",
    subtitle: "Class 10 & 12 Model Papers",
    icon: "📝",
    children: [
      {
        id: "mp-class-12",
        title: "Class 12 Model Paper",
        subtitle: "Class 12 Practice Sets (Year-wise)",
        icon: "📄",
        children: [
          {
            id: "mp-c12-2024",
            title: "2024",
            subtitle: "Class 12 Model Paper 2024",
            icon: "🗓️",
            files: [
              { name: "12th Physics Model Set 2024", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1AsuwB63G6v5tQqhLfSycX7uIuucdE6ei/view?usp=drivesdk" },
              { name: "12th Chemistry Model Set 2024", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1K9b1k_s45hf3_cxu8Pyo-AIlEDYjXMA4/view?usp=drivesdk" },
              { name: "12th Maths Model Set 2024", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1bFxIPF_V7Ir_YP19lG2TBET3MvGIH1t9/view?usp=drivesdk" },
              { name: "12th Biology Model Set 2024", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1kWje7q-orTyvJTXXvq1l4VwNASprEORT/view?usp=drivesdk" },
              { name: "12th English Model Set 2024", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1YGqSCBsVtBqqST1CyZgqz2Lew6lt3jRV/view?usp=drivesdk" },
              { name: "12th Hindi Model Set 2024", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1BGRGnju-QcstP5f5JKM56H5y7PO_f_AY/view?usp=drivesdk" }
            ]
          },
          {
            id: "mp-c12-2025",
            title: "2025",
            subtitle: "Class 12 Model Paper 2025",
            icon: "🗓️",
            files: [
              { name: "12th Physics Model Set 2025", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1HOD1lBDJUpJhOLjwdPyU_-2J7KD2mWq1/view?usp=drivesdk" },
              { name: "12th Chemistry Model Set 2025", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/174EQqvGQPw-Wz6a4ZpyYUG6-y2ZHk6Rt/view?usp=drivesdk" },
              { name: "12th Maths Model Set 2025", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1AeK3e1aUyH23Ckv0f8wEXGedYNH3MzWE/view?usp=drivesdk" },
              { name: "12th Biology Model Set 2025", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1Rlb41RSdjq84tlIDPWjbHYFFykqa2hku/view?usp=drivesdk" },
              { name: "12th English Model Set 2025", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1nNv_iV-4fjWUiRmDbtVmvqZw3koozyfY/view?usp=drivesdk" },
              { name: "12th Hindi Model Set 2025", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/15-CXxixDexDEDVR4DgVH-WoX9R-0gHLK/view?usp=drivesdk" }
            ]
          },
          {
            id: "mp-c12-2026",
            title: "2026",
            subtitle: "Class 12 Model Paper 2026",
            icon: "🗓️",
            files: [
              { name: "12th Physics Model Set 2026", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1a5fxeETEr3Y6Gh23A9XpF4Nt4FExTBcW/view?usp=drivesdk" },
              { name: "12th Chemistry Model Set 2026", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1nUzn_Lf2GWraYeJPuCXeZB32awgqpKzi/view?usp=drivesdk" },
              { name: "12th Maths Model Set 2026", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1PjFbt68vteEkqbfTOoXEMmO2ouZIv5RH/view?usp=drivesdk" },
              { name: "12th Biology Model Set 2026", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1lM5PqrdgqcRL0MUJ5qX7T6SBml6y3Yam/view?usp=drivesdk" },
              { name: "12th English Model Set 2026", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1TsDF9ZJL_07bjC0e_5_aJBM3sr18azwY/view?usp=drivesdk" },
              { name: "12th Hindi Model Set 2026", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/11qXxhb17UxntRr9y28BwLto5Ya_oT8I0/view?usp=drivesdk" }
            ]
          },
          {
            id: "mp-c12-2027",
            title: "2027",
            subtitle: "Class 12 Model Paper 2027",
            icon: "🗓️",
            files: [
              { name: "12th Physics Model Set 2027", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1BMm2NYiOCw59Ttqrhe98koIxLR6U2biV/view?usp=drivesdk" },
              { name: "12th Chemistry Model Set 2027", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1CkgKmbPNqyWwAjv-JYB0riJIaq4DVN22/view?usp=drivesdk" },
              { name: "12th Maths Model Set 2027", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1Ywq4fK5X3VZWFmGC-Nrg9sxXij7K0MI9/view?usp=drivesdk" },
              { name: "12th Biology Model Set 2027", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1eRo7Ey47DDpHNWU1JXLyfVkFLB-jmJxm/view?usp=drivesdk" },
              { name: "12th English Model Set 2027", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1Vyxh2dSjj04maHiZA4bB6PFBqwvqd38w/view?usp=drivesdk" },
              { name: "12th Hindi Model Set 2027", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1y2hW55T05MW_zz74hcQMJfranDOc6XFx/view?usp=drivesdk" }
            ]
          }
        ]
      },
      {
        id: "mp-class-10",
        title: "Class 10 Model Paper",
        subtitle: "Class 10 Practice Sets (Year-wise)",
        icon: "📄",
        children: [
          {
            id: "mp-c10-2024",
            title: "2024",
            subtitle: "Class 10 Model Paper 2024",
            icon: "🗓️",
            files: [
              { name: "10th Science Model Set 2024", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1SEXk11GL-RpKfgRBI6dxIh1Kqy1Yo_IY/view?usp=drivesdk" },
              { name: "10th Maths Model Set 2024", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1XwmWS8h8kVdyyC64Ax3Z9ePhQHxlINzE/view?usp=drivesdk" },
              { name: "10th Social Science Model Set 2024", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1aT7I4cEsonT6RYdBWfguLKylqyQnxBtn/view?usp=drivesdk" },
              { name: "10th Hindi Model Set 2024", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1ZzrWV5VOTcTEVB-aWJKMhnNeZN2szSwx/view?usp=drivesdk" },
              { name: "10th English Model Set 2024", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1LwXwH6QJfENxX3YLl1KDUQNsCuVISeB_/view?usp=drivesdk" },
              { name: "10th Sanskrit Model Set 2024", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1wQ-sszDIx6O_Jf2P-aFWwttZbfiESUEr/view?usp=drivesdk" }
            ]
          },
          {
            id: "mp-c10-2025",
            title: "2025",
            subtitle: "Class 10 Model Paper 2025",
            icon: "🗓️",
            files: [
              { name: "10th Science Model Set 2025", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1zNgBfGzz4sbFsXCWNs5EnTHqZVgTZ97V/view?usp=drivesdk" },
              { name: "10th Maths Model Set 2025", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1AroFPbydparn7Y88A3Kwgg3IanZBG6w2/view?usp=drivesdk" },
              { name: "10th Social Science Model Set 2025", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1YWVFVVbmRwAZK9f42jFP0IurhmnmAKcV/view?usp=drivesdk" },
              { name: "10th Hindi Model Set 2025", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1U9USLorTqUDxIIyZOrfhWxMKqk_2uuYB/view?usp=drivesdk" },
              { name: "10th English Model Set 2025", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1ijWEa_EkV_XZ3NRm_Hrck28MXmVlj0dU/view?usp=drivesdk" },
              { name: "10th Sanskrit Model Set 2025", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1XC6K6v0GgNcELg4DxBMOnzlvDMJXgPzf/view?usp=drivesdk" }
            ]
          },
          {
            id: "mp-c10-2026",
            title: "2026",
            subtitle: "Class 10 Model Paper 2026",
            icon: "🗓️",
            files: [
              { name: "10th Science Model Set 2026", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1axZEaZdpCXNOPhw8-6oKN0fgovC1x7-s/view?usp=drivesdk" },
              { name: "10th Maths Model Set 2026", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1GQLG5oBKnkBeKdMMO4Ia6LpZO34Avfip/view?usp=drivesdk" },
              { name: "10th Social Science Model Set 2026", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/19StDoBgkftaeRqfvG6_C30F5bHIfqRKC/view?usp=drivesdk" },
              { name: "10th Hindi Model Set 2026", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1SyNkefbQD3EvNcKbmRXa4G1V9ctMOHIU/view?usp=drivesdk" },
              { name: "10th English Model Set 2026", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1V56jU-aiZoIvxjKbwaaKZFL-8ceFgPxl/view?usp=drivesdk" },
              { name: "10th Sanskrit Model Set 2026", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1EVHWZgZRi3nbRBTqT5R6fE6ARMbUJChA/view?usp=drivesdk" }
            ]
          },
          {
            id: "mp-c10-2027",
            title: "2027",
            subtitle: "Class 10 Model Paper 2027",
            icon: "🗓️",
            files: [
              { name: "10th Science Model Set 2027", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1Px-T1sBEBvVkZO7m_SbjNuxsqbSw6R97/view?usp=drivesdk" },
              { name: "10th Maths Model Set 2027", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1KQWuLPVNMvB8CEGda2djqeSsEv6imXSS/view?usp=drivesdk" },
              { name: "10th Social Science Model Set 2027", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/18myTKKzOLOQMSfKuXxkSmKt1kFqEUoD0/view?usp=drivesdk" },
              { name: "10th Hindi Model Set 2027", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1NYJNc46YHn64ZJsvbz6_MZpbQgr-E_Uj/view?usp=drivesdk" },
              { name: "10th English Model Set 2027", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1jsm0G7lCd0-ORACu4iwj0c1qPJJ_hK48/view?usp=drivesdk" },
              { name: "10th Sanskrit Model Set 2027", meta: "PDF • Model Paper", url: "https://drive.google.com/file/d/1NFS6cyeQWIlVxpJnxpdp0e8OgNb5r7mK/view?usp=drivesdk" }
            ]
          }
        ]
      }
    ]
  },
  // Question Bank
  {
    id: "question-bank",
    title: "Question Bank",
    subtitle: "Previous Year Questions & Important Sets",
    icon: "🗂️",
    children: [
      {
        id: "qb-class-12",
        title: "Class 12 Question Bank",
        subtitle: "Class 12 PYQ & VVI Questions",
        icon: "📌",
        files: [  ]
      },
      {
        id: "qb-class-10",
        title: "Class 10 Question Bank",
        subtitle: "Class 10 PYQ & VVI Questions",
        icon: "📌",
        files: [  ]
      }
    ]
  }
];

let pathStack = [];
let rcPdfModalOpenedByHistory = false;

const viewIconSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
const downloadIconSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`;

function extractDriveId(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed === "PASTE_ID_HERE" || trimmed === "#") return null;
  const matchD = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (matchD?.[1]) return matchD[1];
  const matchId = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (matchId?.[1]) return matchId[1];
  return /^[a-zA-Z0-9_-]{15,}$/.test(trimmed) ? trimmed : null;
}

function getDriveUrls(file) {
  const raw = (file.url || "").trim();
  const id = extractDriveId(raw);
  if (id) {
    return {
      viewerUrl: `https://drive.google.com/file/d/${id}/preview`,
      externalUrl: `https://drive.google.com/file/d/${id}/view`,
      downloadUrl: `https://drive.usercontent.google.com/download?id=${id}&export=download`
    };
  }
  const ok = raw && raw !== "#" && !raw.includes("PASTE_ID_HERE");
  return { viewerUrl: ok ? raw : "#", externalUrl: ok ? raw : "#", downloadUrl: ok ? raw : "#" };
}

function ensurePdfModal() {
  if (document.getElementById("rcPdfReaderModal")) return;

  const modal = document.createElement("div");
  modal.id = "rcPdfReaderModal";
  modal.style.cssText = `
    position:fixed;inset:0;z-index:99999;display:none;flex-direction:column;
    background:#0b101b;padding:0;margin:0;
  `;

  modal.innerHTML = `
    <style>
      @keyframes rcSpin { to { transform: rotate(360deg); } }
      #rcPdfReaderModal .rc-pdf-top {
        display:flex;align-items:center;justify-content:space-between;gap:12px;
        padding:11px 16px;background:#0f172a;border-bottom:1px solid #1e293b;color:#f8fafc;flex-shrink:0;
      }
      #rcPdfReaderModal .rc-pdf-title-wrap {
        display:flex;align-items:center;gap:10px;min-width:0;flex:1;
      }
      #rcPdfReaderModal .rc-pdf-badge {
        background:#ef4444;color:#fff;font-size:11px;font-weight:800;padding:4px 8px;border-radius:6px;flex-shrink:0;
      }
      #rcPdfReaderModal .rc-pdf-actions {
        display:flex;align-items:center;gap:8px;flex-shrink:0;
      }
      #rcPdfReaderModal .rc-pdf-btn {
        display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:8px;
        border:1px solid #334155;background:#1e293b;color:#fff;font-size:12.5px;font-weight:700;
        text-decoration:none;cursor:pointer;
      }
      #rcPdfReaderModal .rc-pdf-btn.dl { background:#16a34a;border-color:#16a34a; }
      #rcPdfReaderModal .rc-pdf-stage {
        position:relative;flex:1;width:100%;min-height:0;background:#111827;
      }
      #rcPdfReaderModal .rc-pdf-stage iframe {
        position:absolute;inset:0;width:100%;height:100%;border:0;display:block;
      }
      #rcPdfReaderModal .rc-pdf-loader {
        position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;
        align-items:center;justify-content:center;gap:10px;background:#111827;color:#e2e8f0;font-size:13.5px;
      }
      @media (max-width:640px) {
        #rcPdfReaderModal .rc-pdf-btn span { display:none; }
      }
    </style>
    <div class="rc-pdf-top">
      <div class="rc-pdf-title-wrap">
        <span class="rc-pdf-badge">PDF</span>
        <strong id="rcPdfModalTitle" style="font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Study Material</strong>
      </div>
      <div class="rc-pdf-actions">
        <a id="rcPdfModalTabLink" href="#" target="_blank" rel="noopener noreferrer" class="rc-pdf-btn" title="Open in new tab">↗ <span>Full Tab</span></a>
        <button type="button" id="rcPdfModalDownloadBtn" class="rc-pdf-btn dl" title="Download PDF">${downloadIconSvg} <span>Download</span></button>
        <button type="button" onclick="closeRcPdfModal()" class="rc-pdf-btn" style="padding:7px 10px;" title="Close">✕</button>
      </div>
    </div>
    <div id="rcPdfStage" class="rc-pdf-stage">
      <div id="rcPdfLoadingBox" class="rc-pdf-loader">
        <div style="width:32px;height:32px;border:3px solid rgba(255,255,255,0.2);border-top-color:#60a5fa;border-radius:50%;animation:rcSpin 0.8s linear infinite;"></div>
        <span>Loading PDF...</span>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeRcPdfModal();
  });
}

function hidePdfModalUi() {
  const modal = document.getElementById("rcPdfReaderModal");
  const stage = document.getElementById("rcPdfStage");
  const loadingBox = document.getElementById("rcPdfLoadingBox");
  if (stage) stage.querySelectorAll("iframe").forEach((f) => f.remove());
  if (loadingBox) loadingBox.style.display = "flex";
  if (modal) modal.style.display = "none";
  document.body.style.overflow = "";
}

function openRcPdfModal(title, viewerUrl, downloadUrl, externalUrl) {
  if (!viewerUrl || viewerUrl === "#") return alert("PDF link is not available yet.");
  ensurePdfModal();

  const modal = document.getElementById("rcPdfReaderModal");
  const stage = document.getElementById("rcPdfStage");
  const titleEl = document.getElementById("rcPdfModalTitle");
  const tabLink = document.getElementById("rcPdfModalTabLink");
  const dlBtn = document.getElementById("rcPdfModalDownloadBtn");
  const loadingBox = document.getElementById("rcPdfLoadingBox");

  if (modal.style.display !== "flex") {
    try {
      history.pushState({ rcPdfViewerOpen: true }, "");
      rcPdfModalOpenedByHistory = true;
    } catch (_) {
      rcPdfModalOpenedByHistory = false;
    }
  }

  titleEl.textContent = title || "Study Material PDF";
  tabLink.href = externalUrl || viewerUrl;
  dlBtn.onclick = () => triggerDirectDownload(downloadUrl, title);
  if (loadingBox) loadingBox.style.display = "flex";

  stage.querySelectorAll("iframe").forEach((f) => f.remove());
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";

  const frame = document.createElement("iframe");
  frame.allow = "autoplay";
  frame.setAttribute("allowfullscreen", "");
  frame.addEventListener("load", () => {
    if (loadingBox) loadingBox.style.display = "none";
  });
  frame.src = viewerUrl;
  stage.appendChild(frame);
}

function closeRcPdfModal() {
  const modal = document.getElementById("rcPdfReaderModal");
  if (!modal || modal.style.display !== "flex") return;
  if (rcPdfModalOpenedByHistory) {
    rcPdfModalOpenedByHistory = false;
    hidePdfModalUi();
    history.back();
  } else {
    hidePdfModalUi();
  }
}

function triggerDirectDownload(downloadUrl, fileName) {
  if (!downloadUrl || downloadUrl === "#") return alert("PDF link is not available yet.");
  const link = document.createElement("a");
  link.href = downloadUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  if (fileName) link.setAttribute("download", `${fileName}.pdf`);
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function escAttr(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function renderPdfRow(file, subtitleText) {
  const { viewerUrl, externalUrl, downloadUrl } = getDriveUrls(file);
  const ready = viewerUrl !== "#";

  return `
    <div class="rc-sm-file">
      <div class="rc-sm-file-left">
        <span class="rc-sm-tag">PDF</span>
        <div>
          <div class="rc-sm-file-name">${escAttr(file.name)}</div>
          <div class="rc-sm-file-meta">${escAttr(subtitleText || file.meta || "Study Material")}</div>
        </div>
      </div>
      <div class="rc-sm-actions">
        <button type="button" class="rc-sm-icon-btn" title="View PDF" aria-label="View PDF"
          data-ready="${ready ? "1" : "0"}"
          data-title="${escAttr(file.name)}"
          data-viewer="${escAttr(viewerUrl)}"
          data-external="${escAttr(externalUrl)}"
          data-download="${escAttr(downloadUrl)}"
          onclick="onPdfViewClick(this)">${viewIconSvg}</button>
        <button type="button" class="rc-sm-icon-btn dl" title="Download PDF" aria-label="Download PDF"
          data-ready="${ready ? "1" : "0"}"
          data-title="${escAttr(file.name)}"
          data-download="${escAttr(downloadUrl)}"
          onclick="onPdfDownloadClick(this)">${downloadIconSvg}</button>
      </div>
    </div>
  `;
}

function onPdfViewClick(btn) {
  if (btn.dataset.ready !== "1") return alert("PDF link is not available yet.");
  openRcPdfModal(btn.dataset.title, btn.dataset.viewer, btn.dataset.download, btn.dataset.external);
}

function onPdfDownloadClick(btn) {
  if (btn.dataset.ready !== "1") return alert("PDF link is not available yet.");
  triggerDirectDownload(btn.dataset.download, btn.dataset.title);
}

function getEls() {
  return {
    breadcrumbEl: document.getElementById("rcBreadcrumb"),
    itemsContainerEl: document.getElementById("rcItemsContainer"),
    searchInputEl: document.getElementById("rcSearchInput")
  };
}

function getCurrentFolders() {
  return pathStack.length === 0 ? rcStudyTree : (pathStack[pathStack.length - 1].children || []);
}

function getCurrentFiles() {
  return pathStack.length === 0 ? [] : (pathStack[pathStack.length - 1].files || []);
}

function countSubItems(folder) {
  const fCount = folder.children?.length || 0;
  const pCount = folder.files?.length || 0;
  const parts = [];
  if (fCount) parts.push(`${fCount} folder${fCount > 1 ? "s" : ""}`);
  if (pCount) parts.push(`${pCount} PDF${pCount > 1 ? "s" : ""}`);
  return parts.join(" • ") || "Empty";
}

function toUrlSlug(titleOrId) {
  return String(titleOrId || "").toLowerCase().trim().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function getCleanFolderPath(stack) {
  if (!stack?.length) return "";
  return stack.map((item) => {
    const shortTitle = String(item.title || item.id).replace(/\b(model paper|question bank)\b/gi, "").trim();
    return toUrlSlug(shortTitle || item.title || item.id);
  }).filter(Boolean).join("/");
}

function syncUrlWithPathStack(replace = false) {
  const cleanPath = getCleanFolderPath(pathStack);
  const nextHash = cleanPath ? `#${cleanPath}` : "";
  const nextUrl = `${window.location.pathname}${nextHash}`;
  try {
    if (replace) history.replaceState({ rcCleanPath: cleanPath }, "", nextUrl);
    else history.pushState({ rcCleanPath: cleanPath }, "", nextUrl);
  } catch (_) {
    window.location.hash = nextHash;
  }
}

function restorePathFromUrl() {
  let rawPath = "";
  if (window.location.hash && window.location.hash.length > 1) {
    rawPath = decodeURIComponent(window.location.hash.slice(1)).replace(/^folder=/, "");
  }
  if (!rawPath) rawPath = new URLSearchParams(window.location.search).get("dir") || "";

  if (!rawPath) {
    pathStack = [];
    renderView();
    return;
  }

  const parts = rawPath.split("/").filter(Boolean);
  let currentList = rcStudyTree;
  const restored = [];

  for (const part of parts) {
    const targetSlug = toUrlSlug(part);
    const found = currentList.find((item) => {
      const shortTitleSlug = toUrlSlug(String(item.title || "").replace(/\b(model paper|question bank)\b/gi, ""));
      return toUrlSlug(item.id) === targetSlug || toUrlSlug(item.title) === targetSlug || shortTitleSlug === targetSlug;
    });
    if (!found) break;
    restored.push(found);
    currentList = found.children || [];
  }

  pathStack = restored;
  const { searchInputEl } = getEls();
  if (searchInputEl) searchInputEl.value = "";
  renderView();
}

function openFolderById(id) {
  const target = getCurrentFolders().find((item) => item.id === id);
  if (!target) return;
  pathStack.push(target);
  const { searchInputEl } = getEls();
  if (searchInputEl) searchInputEl.value = "";
  syncUrlWithPathStack(false);
  renderView();
}

function jumpToLevel(index) {
  pathStack = index < 0 ? [] : pathStack.slice(0, index + 1);
  const { searchInputEl } = getEls();
  if (searchInputEl) searchInputEl.value = "";
  syncUrlWithPathStack(false);
  renderView();
}

function renderBreadcrumb() {
  const { breadcrumbEl } = getEls();
  if (!breadcrumbEl) return;
  let html = `<button type="button" class="rc-sm-crumb ${pathStack.length === 0 ? "active" : ""}" onclick="jumpToLevel(-1)">All Materials</button>`;
  pathStack.forEach((node, idx) => {
    html += `<span class="rc-sm-sep">/</span><button type="button" class="rc-sm-crumb ${idx === pathStack.length - 1 ? "active" : ""}" onclick="jumpToLevel(${idx})">${escAttr(node.title)}</button>`;
  });
  breadcrumbEl.innerHTML = html;
}

function renderView() {
  renderBreadcrumb();
  const { itemsContainerEl } = getEls();
  if (!itemsContainerEl) return;

  const folders = getCurrentFolders();
  const files = getCurrentFiles();
  let html = "";

  if (pathStack.length > 0) {
    const currentNode = pathStack[pathStack.length - 1];
    html += `<div class="rc-sm-toolbar"><button type="button" class="rc-sm-back" onclick="jumpToLevel(${pathStack.length - 2})">← Back</button><span class="rc-sm-meta-pill">${escAttr(currentNode.title)} • ${countSubItems(currentNode)}</span></div>`;
  }

  if (folders.length > 0) {
    html += `<div class="rc-sm-grid">` + folders.map((f) => `
      <div class="rc-sm-card" role="button" tabindex="0" onclick="openFolderById('${f.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openFolderById('${f.id}');}">
        <div class="rc-sm-icon">${f.icon || "📁"}</div>
        <div class="rc-sm-body">
          <h3 class="rc-sm-title">${escAttr(f.title)}</h3>
          <p class="rc-sm-sub">${escAttr(f.subtitle || "")}</p>
          <span class="rc-sm-count">${countSubItems(f)}</span>
        </div>
        <div class="rc-sm-arrow">›</div>
      </div>
    `).join("") + `</div>`;
  }

  if (files.length > 0) {
    html += `<div class="rc-sm-files">` + files.map((file) => renderPdfRow(file)).join("") + `</div>`;
  }

  if (!folders.length && !files.length) {
    html += `<div class="rc-sm-empty-wrap"><div class="rc-sm-empty">No files available in this folder yet.</div><button type="button" class="rc-sm-reset-btn" onclick="jumpToLevel(${pathStack.length - 2})">Go Back</button></div>`;
  }

  itemsContainerEl.innerHTML = html;
}

function collectMatches(nodes, trail, query, results) {
  for (const node of nodes) {
    const nextTrail = [...trail, node.title];
    if (node.title.toLowerCase().includes(query) || (node.subtitle || "").toLowerCase().includes(query)) {
      results.push({ kind: "folder", node, trail: nextTrail });
    }
    if (node.files) {
      for (const file of node.files) {
        if (file.name.toLowerCase().includes(query)) results.push({ kind: "file", file, trail: nextTrail });
      }
    }
    if (node.children) collectMatches(node.children, nextTrail, query, results);
  }
}

function handleSearch(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  const { breadcrumbEl, itemsContainerEl } = getEls();
  if (!q) return renderView();

  const matches = [];
  collectMatches(rcStudyTree, [], q, matches);
  if (breadcrumbEl) breadcrumbEl.innerHTML = `<span class="rc-sm-crumb active">Search: "${escAttr(rawQuery)}"</span>`;
  if (!itemsContainerEl) return;

  if (!matches.length) {
    itemsContainerEl.innerHTML = `<div class="rc-sm-empty-wrap"><div class="rc-sm-empty">No results found for "${escAttr(rawQuery)}".</div><button type="button" class="rc-sm-reset-btn" onclick="jumpToLevel(-1)">All Materials</button></div>`;
    return;
  }

  itemsContainerEl.innerHTML = `<div class="rc-sm-files">` + matches.map((m) => {
    if (m.kind === "file") return renderPdfRow(m.file, m.trail.join(" / "));
    return `<div class="rc-sm-file" role="button" tabindex="0" data-trail="${escAttr(JSON.stringify(m.trail))}" onclick="openFolderByTrail(JSON.parse(this.dataset.trail))"><div class="rc-sm-file-left"><span class="rc-sm-tag folder">FOLDER</span><div><div class="rc-sm-file-name">${escAttr(m.node.title)}</div><div class="rc-sm-file-meta">${escAttr(m.trail.join(" / "))}</div></div></div><span class="rc-sm-open">Open ›</span></div>`;
  }).join("") + `</div>`;
}

function openFolderByTrail(trail) {
  let currentList = rcStudyTree;
  const nextStack = [];
  for (const title of trail) {
    const found = currentList.find((n) => n.title === title);
    if (!found) break;
    nextStack.push(found);
    currentList = found.children || [];
  }
  pathStack = nextStack;
  const { searchInputEl } = getEls();
  if (searchInputEl) searchInputEl.value = "";
  syncUrlWithPathStack(false);
  renderView();
}

window.addEventListener("popstate", () => {
  const currentModal = document.getElementById("rcPdfReaderModal");
  if (currentModal && currentModal.style.display === "flex") {
    rcPdfModalOpenedByHistory = false;
    hidePdfModalUi();
    return;
  }
  restorePathFromUrl();
});

window.addEventListener("hashchange", restorePathFromUrl);

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", restorePathFromUrl);
} else {
  restorePathFromUrl();
}