using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MeUi.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddAiAgentEntities : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "AiAgentSystemPrompts",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Content = table.Column<string>(type: "text", nullable: false),
                    IsDefault = table.Column<bool>(type: "boolean", nullable: false, defaultValue: false),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false, defaultValue: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    DeletedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AiAgentSystemPrompts", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "AiAgentTools",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Description = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    ToolType = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    FunctionName = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Parameters = table.Column<string>(type: "text", nullable: true),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false, defaultValue: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    DeletedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AiAgentTools", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "AiAgentSessions",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    SessionTitle = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: true),
                    StartedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    LastActivityAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    SystemPromptId = table.Column<Guid>(type: "uuid", nullable: true),
                    AiAgentSystemPromptId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    DeletedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AiAgentSessions", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AiAgentSessions_AiAgentSystemPrompts_AiAgentSystemPromptId",
                        column: x => x.AiAgentSystemPromptId,
                        principalTable: "AiAgentSystemPrompts",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_AiAgentSessions_AiAgentSystemPrompts_SystemPromptId",
                        column: x => x.SystemPromptId,
                        principalTable: "AiAgentSystemPrompts",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.SetNull);
                });

            migrationBuilder.CreateTable(
                name: "AiAgentChatSessions",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    SessionId = table.Column<Guid>(type: "uuid", nullable: false),
                    Role = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    Content = table.Column<string>(type: "text", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    DeletedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AiAgentChatSessions", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AiAgentChatSessions_AiAgentSessions_SessionId",
                        column: x => x.SessionId,
                        principalTable: "AiAgentSessions",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "TenantUserAiAgentSessions",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    TenantUserId = table.Column<Guid>(type: "uuid", nullable: false),
                    AiAgentSessionId = table.Column<Guid>(type: "uuid", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    DeletedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TenantUserAiAgentSessions", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TenantUserAiAgentSessions_AiAgentSessions_AiAgentSessionId",
                        column: x => x.AiAgentSessionId,
                        principalTable: "AiAgentSessions",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_TenantUserAiAgentSessions_TenantUsers_TenantUserId",
                        column: x => x.TenantUserId,
                        principalTable: "TenantUsers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "UserAiAgentSessions",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    UserId = table.Column<Guid>(type: "uuid", nullable: false),
                    AiAgentSessionId = table.Column<Guid>(type: "uuid", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    DeletedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_UserAiAgentSessions", x => x.Id);
                    table.ForeignKey(
                        name: "FK_UserAiAgentSessions_AiAgentSessions_AiAgentSessionId",
                        column: x => x.AiAgentSessionId,
                        principalTable: "AiAgentSessions",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_UserAiAgentSessions_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentChatSessions_CreatedAt",
                table: "AiAgentChatSessions",
                column: "CreatedAt");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentChatSessions_DeletedAt",
                table: "AiAgentChatSessions",
                column: "DeletedAt");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentChatSessions_SessionId",
                table: "AiAgentChatSessions",
                column: "SessionId");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentSessions_AiAgentSystemPromptId",
                table: "AiAgentSessions",
                column: "AiAgentSystemPromptId");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentSessions_DeletedAt",
                table: "AiAgentSessions",
                column: "DeletedAt");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentSessions_LastActivityAt",
                table: "AiAgentSessions",
                column: "LastActivityAt");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentSessions_StartedAt",
                table: "AiAgentSessions",
                column: "StartedAt");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentSessions_SystemPromptId",
                table: "AiAgentSessions",
                column: "SystemPromptId");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentSystemPrompts_DeletedAt",
                table: "AiAgentSystemPrompts",
                column: "DeletedAt");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentSystemPrompts_IsActive",
                table: "AiAgentSystemPrompts",
                column: "IsActive");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentSystemPrompts_IsDefault",
                table: "AiAgentSystemPrompts",
                column: "IsDefault",
                filter: "\"IsDefault\" = true AND \"DeletedAt\" IS NULL");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentSystemPrompts_Name",
                table: "AiAgentSystemPrompts",
                column: "Name",
                unique: true,
                filter: "\"DeletedAt\" IS NULL");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentTools_DeletedAt",
                table: "AiAgentTools",
                column: "DeletedAt");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentTools_IsActive",
                table: "AiAgentTools",
                column: "IsActive");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentTools_Name",
                table: "AiAgentTools",
                column: "Name",
                unique: true,
                filter: "\"DeletedAt\" IS NULL");

            migrationBuilder.CreateIndex(
                name: "IX_AiAgentTools_ToolType",
                table: "AiAgentTools",
                column: "ToolType");

            migrationBuilder.CreateIndex(
                name: "IX_TenantUserAiAgentSessions_AiAgentSessionId",
                table: "TenantUserAiAgentSessions",
                column: "AiAgentSessionId");

            migrationBuilder.CreateIndex(
                name: "IX_TenantUserAiAgentSessions_DeletedAt",
                table: "TenantUserAiAgentSessions",
                column: "DeletedAt");

            migrationBuilder.CreateIndex(
                name: "IX_TenantUserAiAgentSessions_TenantUserId_AiAgentSessionId",
                table: "TenantUserAiAgentSessions",
                columns: new[] { "TenantUserId", "AiAgentSessionId" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_UserAiAgentSessions_AiAgentSessionId",
                table: "UserAiAgentSessions",
                column: "AiAgentSessionId");

            migrationBuilder.CreateIndex(
                name: "IX_UserAiAgentSessions_DeletedAt",
                table: "UserAiAgentSessions",
                column: "DeletedAt");

            migrationBuilder.CreateIndex(
                name: "IX_UserAiAgentSessions_UserId_AiAgentSessionId",
                table: "UserAiAgentSessions",
                columns: new[] { "UserId", "AiAgentSessionId" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AiAgentChatSessions");

            migrationBuilder.DropTable(
                name: "AiAgentTools");

            migrationBuilder.DropTable(
                name: "TenantUserAiAgentSessions");

            migrationBuilder.DropTable(
                name: "UserAiAgentSessions");

            migrationBuilder.DropTable(
                name: "AiAgentSessions");

            migrationBuilder.DropTable(
                name: "AiAgentSystemPrompts");
        }
    }
}
