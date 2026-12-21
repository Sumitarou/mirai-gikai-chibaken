-- ============================================================
-- 10. service_role へのテーブルGRANT
-- ============================================================
-- Supabase は 2026-10-30 以降、新しい public テーブルへ
-- anon / authenticated / service_role への自動GRANTを付けない。
-- 本テンプレートは RLS 有効＋ポリシーなしで、アクセスは
-- サーバー側 createAdminClient() (service_role) 経由のみのため、
-- service_role にだけ明示的にGRANTする。
-- anon / authenticated には付けない（公開側もサーバー経由で読む）。

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
  public.ai_settings,
  public.bill_contents,
  public.bill_discussions,
  public.bill_member_stances,
  public.bills,
  public.bills_tags,
  public.chat_usage_events,
  public.chats,
  public.committee_meeting_topics,
  public.committee_meetings,
  public.committees,
  public.council_members,
  public.council_sessions,
  public.expert_registrations,
  public.faction_stances,
  public.factions,
  public.general_questions,
  public.interview_configs,
  public.interview_messages,
  public.interview_questions,
  public.interview_rating_feedbacks,
  public.interview_report,
  public.interview_sessions,
  public.member_report_feeds,
  public.press_conference_items,
  public.press_conference_turns,
  public.press_conferences,
  public.preview_tokens,
  public.report_reactions,
  public.tags,
  public.topic_analysis_classifications,
  public.topic_analysis_topics,
  public.topic_analysis_versions
TO service_role;
